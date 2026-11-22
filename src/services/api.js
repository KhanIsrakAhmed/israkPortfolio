// Turns "/assets/x.png" into a URL that also works when the site is served
// from a sub-path (the app uses homepage "."). Absolute URLs pass through.
export const assetUrl = (path) => {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  const base = process.env.PUBLIC_URL || "";
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
};
