// One or more non-empty segments. Disallow encoded separators, dot segments,
// fragments and query strings so routes and discussion keys stay unambiguous.
export const slugPattern: RegExp = /^[\p{L}\p{N}_-]+(?:\/[\p{L}\p{N}_-]+)*$/u;
export const postPath = (slug: string): string => `/posts/${slug}/`;
