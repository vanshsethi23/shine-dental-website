import * as React from 'react';

/** A patient's words, with the yellow star row. Quotes must be real and attributed. */
export interface TestimonialProps extends React.HTMLAttributes<HTMLElement> {
  quote: string;
  name: string;
  /** Treatment and timeframe, e.g. "Dental Implants · March 2024" */
  detail?: string;
  rating?: number;
}
export function Testimonial(props: TestimonialProps): JSX.Element;
