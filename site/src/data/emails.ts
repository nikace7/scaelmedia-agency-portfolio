// Client email designs shown on the site. Images are made by tools/make-emails.sh (600 px wide WebP in public/emails).
// All are real client work; if a client asks to be removed, delete the entry and its image.
export interface Email {
  slug: string;
  brand: string;
  industry: string;
  type: string;
  /** Height of the 600 px wide image, so the page reserves its space before it loads. */
  height: number;
  alt: string;
}

/** The eight on the landing page, ordered so neighbours differ in industry. */
export const reelEmails: readonly Email[] = [
  { slug: 'jot-black-friday', brand: 'Jot', industry: 'Coffee', type: 'Black Friday sale', height: 2086,
    alt: 'Jot email announcing an early Black Friday sale with up to 40% off coffee' },
  { slug: 'just-date-welcome', brand: 'Just Date', industry: 'Food', type: 'Welcome', height: 3870,
    alt: 'Just Date welcome email offering 10% off the first order' },
  { slug: 'pawly-waitlist', brand: 'Pawly', industry: 'Pet tech', type: 'Pre-launch waitlist', height: 2898,
    alt: 'Pawly email inviting cat owners to early access for a cat door with prey detection' },
  { slug: 'love-wellness-referral', brand: 'Love Wellness', industry: 'Wellness', type: 'Referral', height: 1930,
    alt: 'Love Wellness referral email: give a friend $20 off and get $20 back' },
  { slug: 'beam-launch', brand: 'Beam', industry: 'Wellness', type: 'Product launch', height: 1840,
    alt: 'Beam email launching a limited-edition Chocolate Peanut Butter Dream blend' },
  { slug: 'shan-toad-reviews', brand: 'Shan & Toad', industry: 'Kids fashion', type: 'Customer reviews', height: 3122,
    alt: 'Shan & Toad email built around reviews from parents' },
  { slug: 'gleamin-offer', brand: 'Gleamin', industry: 'Skincare', type: 'Amazon-exclusive offer', height: 1548,
    alt: 'Gleamin email offering 25% off and free shipping through Amazon' },
  { slug: 'iqbar-education', brand: 'IQBAR', industry: 'Snacks', type: 'Brand education', height: 2404,
    alt: 'IQBAR email explaining the nutrition in its bars' },
];
