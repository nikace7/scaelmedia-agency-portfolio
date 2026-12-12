// What the booking form's typed answers must look like. The browser's own email check accepts name@shop, so the
// domain needs a dot and a real ending.

/** A store address: a host with a dot and a letter ending (yourstore.com), with or without https:// or a path. */
export const looksLikeSite = (v: string): boolean => {
  try {
    const url = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    // name@yourstore.com parses as a login to yourstore.com: that is an email, not a store address.
    return !url.username && !url.password && /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(url.hostname);
  } catch {
    return false;
  }
};

/** An email address whose domain has a dot and a letter ending (name@yourstore.com). */
export const looksLikeEmail = (v: string): boolean => /^[^@\s]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(v);
