import { siteConfig } from "../config/site";
import { getBasePath } from "./router";

// Un solo dominio dichiarato, anche quando si visita un alias come www.
// La configurazione delle anteprime comprende già il relativo base path.
const absoluteUrl = (path = "") =>
  new URL(path.replace(/^\/+/, ""), siteConfig.defaultSiteUrl).toString();

export const canonicalUrl = (path = "/") => {
  const cleanPath = path.replace(/\/+$/, "");
  return absoluteUrl(cleanPath ? `${cleanPath}/` : "");
};

export const absoluteImageUrl = (image = siteConfig.defaultSocialImage) => {
  const source = image || siteConfig.defaultSocialImage;
  if (/^https?:\/\//.test(source)) return source;
  if (source.startsWith("//")) return new URL(source, siteConfig.defaultSiteUrl).href;
  const base = getBasePath();
  const relative = base !== "/" && source.startsWith(`${base}/`)
    ? source.slice(base.length)
    : source;
  return absoluteUrl(relative);
};
