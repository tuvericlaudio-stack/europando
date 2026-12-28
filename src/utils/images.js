import { asset, isAbsoluteUrl, resolveAsset } from "./assets";
import optimizedImages from "../data/optimizedImages.json";

// Conserviamo gli originali (anche per Open Graph e download diretti), ma
// serviamo una variante più leggera dove disponibile. Le nuove immagini non
// ancora ottimizzate continuano a funzionare senza modifiche ai dati.
export function imageProps(path, sizes) {
  if (!path || isAbsoluteUrl(path)) return { src: path };

  const base = import.meta.env.BASE_URL || "/";
  const key = (base !== "/" && path.startsWith(base)
    ? path.slice(base.length)
    : path).replace(/^\/+/, "");
  const image = optimizedImages[key];

  if (!image) return { src: resolveAsset(path) };

  return {
    src: asset(image.src),
    width: image.width,
    height: image.height,
    ...(image.small && sizes
      ? {
          srcSet: `${asset(image.small)} 640w, ${asset(image.src)} ${image.width}w`,
          sizes,
        }
      : {}),
  };
}
