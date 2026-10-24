/**
 * Every hours string on the site is produced here from clinic.hours.
 * Nothing in src/ outside src/data/ may type a clinic time directly.
 */
import { clinic, type Session } from '../data/clinic';

const DAY_NAMES = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAY_SHORT = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** 24-hour "HH:MM" -> 12-hour "H:MM am|pm" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export const sessionRange = (s: Session) => `${formatTime(s.opens)} to ${formatTime(s.closes)}`;

const { openDays, sessions } = clinic.hours;
const first = openDays[0];
const last = openDays[openDays.length - 1];
const closedDays = [1, 2, 3, 4, 5, 6, 7].filter((d) => !openDays.includes(d));

/** "Monday to Saturday" */
export const openDaysLong = `${DAY_NAMES[first]} to ${DAY_NAMES[last]}`;
/** "Mon to Sat" */
export const openDaysShort = `${DAY_SHORT[first]} to ${DAY_SHORT[last]}`;
/** "Sunday" */
export const closedDaysLong = closedDays.map((d) => DAY_NAMES[d]).join(' and ');

/** Every session as "H:MM am to H:MM pm", joined with "and". */
export const sessionsText = sessions.map(sessionRange).join(' and ');

/** "<open days>, <sessions>. <closed days> closed." */
export const hoursSentence = `${openDaysLong}, ${sessionsText}. ${closedDaysLong} closed.`;

/** Neutral server-rendered fallback for the open-now badge: "<days>, <first open> to <last close>" */
export const hoursSpan = `${openDaysShort}, ${formatTime(sessions[0].opens)} to ${formatTime(
  sessions[sessions.length - 1].closes,
)}`;

/** Rows for footer / contact tables. */
export const hoursRows = [
  { days: openDaysLong, times: sessions.map(sessionRange) },
  { days: closedDaysLong, times: ['Closed'] },
];

/** schema.org openingHoursSpecification */
export const openingHoursSpecification = sessions.map((s) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: openDays.map((d) => DAY_NAMES[d]),
  opens: s.opens,
  closes: s.closes,
}));

/** Serialisable data for the client-side open-now script. */
export const hoursForClient = {
  tz: clinic.hours.timeZone,
  days: openDays,
  sessions: sessions.map((s) => [s.opens, s.closes]),
};
