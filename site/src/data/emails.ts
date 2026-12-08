// Client email designs shown on the site. Images are made by tools/make-emails.sh (600 px wide WebP in public/emails).
// All are real client work; if a client asks to be removed, delete the entry and its image.
export const kinds = ['Welcome', 'Launch', 'Sale', 'Social proof', 'Loyalty', 'Education'] as const;
export type Kind = (typeof kinds)[number];

export interface Email {
  slug: string;
  brand: string;
  industry: string;
  type: string;
  /** The gallery's filter group. */
  kind: Kind;
  /** Height of the 600 px wide image, so the page reserves its space before it loads. */
  height: number;
  alt: string;
}

/** The eight on the landing page, ordered so neighbours differ in industry. */
export const reelEmails: readonly Email[] = [
  { slug: 'jot-black-friday', brand: 'Jot', industry: 'Coffee', type: 'Black Friday sale', kind: 'Sale', height: 2086,
    alt: 'Jot email announcing an early Black Friday sale with up to 40% off coffee' },
  { slug: 'just-date-welcome', brand: 'Just Date', industry: 'Food', type: 'Welcome', kind: 'Welcome', height: 3870,
    alt: 'Just Date welcome email offering 10% off the first order' },
  { slug: 'pawly-waitlist', brand: 'Pawly', industry: 'Pet tech', type: 'Pre-launch waitlist', kind: 'Launch', height: 2898,
    alt: 'Pawly email inviting cat owners to early access for a cat door with prey detection' },
  { slug: 'love-wellness-referral', brand: 'Love Wellness', industry: 'Wellness', type: 'Referral', kind: 'Loyalty', height: 1930,
    alt: 'Love Wellness referral email: give a friend $20 off and get $20 back' },
  { slug: 'beam-launch', brand: 'Beam', industry: 'Wellness', type: 'Product launch', kind: 'Launch', height: 1840,
    alt: 'Beam email launching a limited-edition Chocolate Peanut Butter Dream blend' },
  { slug: 'shan-toad-reviews', brand: 'Shan & Toad', industry: 'Kids fashion', type: 'Customer reviews', kind: 'Social proof', height: 3122,
    alt: 'Shan & Toad email built around reviews from parents' },
  { slug: 'gleamin-offer', brand: 'Gleamin', industry: 'Skincare', type: 'Amazon-exclusive offer', kind: 'Sale', height: 1548,
    alt: 'Gleamin email offering 25% off and free shipping through Amazon' },
  { slug: 'iqbar-education', brand: 'IQBAR', industry: 'Snacks', type: 'Brand education', kind: 'Education', height: 2404,
    alt: 'IQBAR email explaining the nutrition in its bars' },
];

/** The rest, shown only in the /work gallery. */
const galleryOnly: readonly Email[] = [
  { slug: 'lamborghini-wine-launch', brand: 'Lamborghini', industry: 'Wine', type: 'Product launch', kind: 'Launch', height: 6206,
    alt: 'Lamborghini email introducing a prestige sparkling wine, with award and press quotes' },
  { slug: 'real-noni-welcome', brand: 'Real Noni', industry: 'Wellness', type: 'Product intro', kind: 'Education', height: 3206,
    alt: 'Real Noni email presenting noni as a superfood and introducing its soothing noni lotion' },
  { slug: 'sanzo-flavours', brand: 'Sanzo', industry: 'Drinks', type: 'Welcome', kind: 'Welcome', height: 3928,
    alt: 'Sanzo welcome email showing its Asian-flavoured sparkling water cans and a buy-two-get-one offer' },
  { slug: 'health-ade-sale', brand: 'Health-Ade', industry: 'Drinks', type: 'Memorial Day sale', kind: 'Sale', height: 2818,
    alt: 'Health-Ade kombucha email with 15 to 25% off by number of cases' },
  { slug: 'kurk-intro', brand: 'Kurk', industry: 'Wellness', type: 'Product intro', kind: 'Education', height: 3176,
    alt: 'Kurk email introducing a curcumin drink that tastes like vanilla' },
  { slug: 'copper-cow-black-friday', brand: 'Copper Cow Coffee', industry: 'Coffee', type: 'Black Friday sale', kind: 'Sale', height: 2142,
    alt: 'Copper Cow Coffee Black Friday email with 20% off lattes and 25% off pour-overs on Amazon' },
  { slug: 'in-good-taste-fathers-day', brand: 'In Good Taste', industry: 'Wine', type: "Father's Day bundle", kind: 'Sale', height: 4772,
    alt: "In Good Taste Father's Day email offering $10 off a pizza and wine pairing kit" },
  { slug: 'highline-best-sellers', brand: 'Highline Wellness', industry: 'Wellness', type: 'Community and best sellers', kind: 'Loyalty', height: 4220,
    alt: 'Highline Wellness email inviting readers to its community and showing its best sellers' },
];

/** Everything in the gallery: the landing page's eight first. */
export const allEmails: readonly Email[] = [...reelEmails, ...galleryOnly];
