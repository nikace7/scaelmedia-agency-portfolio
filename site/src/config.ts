// Settings that only Scael can fill in. Anything left null switches its feature off cleanly instead of breaking.

/** Cal.com booking link for the free audit, e.g. 'scaelmedia/audit'. Null: the form ends with the email option. */
export const CAL_LINK: string | null = 'scaelmedia/audit';

/** Where people can email instead of booking. Null: shown as a muted [hello@ address] placeholder. */
export const HELLO_EMAIL: string | null = 'nikesh@scaelmedia.com';

/** Klaviyo public API key (company ID) and the list the free guide signs people up to.
 *  Both null: the free-guide pop-up stays off, so no email is ever collected into nowhere. */
export const KLAVIYO_COMPANY_ID: string | null = null;
export const KLAVIYO_GUIDE_LIST_ID: string | null = null;

/** The smallest store (USD a month) the service is for; the booking form and the guarantee use it. */
export const MIN_REVENUE = 80_000;
