/**
 * Optional build-time fetch of Google reviews from the Places API (New).
 * Never scrapes Google Maps. Falls back to src/data/reviews.ts on any error
 * or when the key / place ID is missing.
 */
import { clinic } from '../data/clinic';
import { reviews as manualReviews, type Review } from '../data/reviews';
import { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID } from './env';

export interface ReviewSet {
  reviews: Review[];
  rating: number;
  reviewCount: number | null;
  source: 'google-places' | 'manual';
  /** True when Google's API also returned review texts (it can return none). */
  liveReviews?: boolean;
  profileUrl: string;
}

let cached: Promise<ReviewSet> | null = null;

const sortRecentFirst = (list: Review[]) =>
  [...list].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

const manual = (): ReviewSet => ({
  reviews: sortRecentFirst(manualReviews),
  rating: clinic.google.rating,
  reviewCount: clinic.google.reviewCount,
  source: 'manual',
  profileUrl: clinic.google.reviewsUrl,
});

async function fetchPlaces(): Promise<ReviewSet> {
  if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) return manual();
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(GOOGLE_PLACE_ID)}`, {
      headers: {
        'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const data = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: {
        rating?: number;
        publishTime?: string;
        googleMapsUri?: string;
        originalText?: { text?: string };
        text?: { text?: string };
        authorAttribution?: { displayName?: string; uri?: string };
      }[];
    };
    const list: Review[] = (data.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? 'Google user',
        authorUrl: r.authorAttribution?.uri,
        rating: r.rating ?? null,
        date: r.publishTime ? r.publishTime.slice(0, 10) : null,
        // Original language text, unedited.
        text: r.originalText?.text ?? r.text?.text ?? '',
        url: r.googleMapsUri ?? data.googleMapsUri ?? null,
        placeholder: false,
        source: 'google-places' as const,
      }))
      .filter((r) => r.text.trim() !== '');
    // Google's API returns at most 5 reviews. Merge them with the verbatim list
    // in reviews.ts (API version wins for the same reviewer, as it is untruncated
    // and has an exact date), most recent first.
    const key = (r: Review) => r.author.trim().toLowerCase();
    const fromApi = new Set(list.map(key));
    const merged = [...list, ...manualReviews.filter((r) => !r.placeholder && !fromApi.has(key(r)))];
    return {
      reviews: sortRecentFirst(merged.length ? merged : manualReviews),
      // Live figures from the Google Business Profile.
      rating: data.rating ?? clinic.google.rating,
      reviewCount: data.userRatingCount ?? clinic.google.reviewCount,
      source: 'google-places',
      liveReviews: list.length > 0,
      profileUrl: clinic.google.reviewsUrl,
    };
  } catch {
    return manual();
  }
}

export const getReviews = () => (cached ??= fetchPlaces());
