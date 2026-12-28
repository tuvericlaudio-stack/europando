import { asset } from "../utils/assets";
import { imageProps } from "../utils/images";

// Il marchio originale resta invariato. Il contenitore nasconde i margini
// inutilizzati della sua immagine, così la grafica è leggibile a parità di spazio.
export default function BrandLogo({ logoSrc = asset("logo-europando.png"), variant = "header", alt = "Europando", lazy = false }) {
  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <img {...imageProps(logoSrc)} alt={alt} loading={lazy ? "lazy" : undefined} />
    </span>
  );
}
