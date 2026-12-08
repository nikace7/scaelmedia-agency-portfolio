// Client words. Only real quotes from real clients go live: each needs `source` (where the client said it, e.g.
// "Email from the client, 2027-01-12") and their written permission on file. Entries marked `sample` are layout
// filler: they show on the local dev server only and are never built into the live site (see `liveTestimonials`).
export interface Testimonial {
  quote: string;
  /** Omit for the anonymous format: role and industry only. */
  name?: string;
  role: string;
  brand?: string;
  industry: string;
  /** A short result line shown in amber, only if the client's own figures back it. */
  result?: string;
  /** Where the client said it. Required for a quote to go live. */
  source?: string;
  /** Layout filler for design work; never published. */
  sample?: true;
}

export const testimonials: Testimonial[] = [
  {
    sample: true,
    quote: 'Email used to be an afterthought at every launch. Now our flows bring in 24% of monthly revenue, and our repeat purchase rate went from 18% to 31% in four months.',
    name: 'Claire Bennett', role: 'Co-founder', brand: 'Sola Atelier', industry: "Women's fashion",
    result: 'Repeat purchase rate 18% → 31%',
  },
  {
    sample: true,
    quote: "Email was 11% of our revenue and I was writing campaigns on Sunday nights. Six months later it's 42%, and I haven't opened a Klaviyo draft since onboarding.",
    role: 'Founder', industry: 'Supplements, US',
  },
  {
    sample: true,
    quote: 'We were sure emailing more than once a week would hurt our open rates. Better segmentation halved our unsubscribes and added $41K in renewals in 60 days. It was the highest-return fix we made before Q4.',
    name: 'Marcus Vance', role: 'Head of Growth', brand: 'Hearth & Brew', industry: 'Food and drink',
  },
  {
    sample: true,
    quote: 'Years of sending to unengaged lists had our promotions landing in spam. After a full clean-up and warm-up, opens are back to 47% and email is our most predictable channel.',
    name: 'Priya Nair', role: 'Founder', brand: 'Kora Labs', industry: 'Health and wellness',
  },
  {
    sample: true,
    quote: 'Abandoned checkout recovery went from 4% to 13.5% in the first month. That alone covered the retainer three times over.',
    name: 'Daniel Cho', role: 'Operations Director', brand: 'Ridgeway Goods', industry: 'Apparel',
  },
];

/** What a build may show: real, sourced quotes everywhere; samples too on the local dev server only. */
export const liveTestimonials = (isDev: boolean) =>
  testimonials.filter(t => (t.sample ? isDev : Boolean(t.source)));
