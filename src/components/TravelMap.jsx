import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../utils/assets";

// Estensione e proiezione della carta Natural Earth in public/europa-cartina.webp.
const project = ({ lat, lon }) => ({ x: (lon + 25) / 70 * 100, y: (72 - lat) / 39 * 100 });

export default function TravelMap({ destinations }) {
  const [zoom, setZoom] = useState(1);
  const mapped = destinations.filter(({ mapLocation }) => {
    if (!mapLocation || !Number.isFinite(mapLocation.lat) || !Number.isFinite(mapLocation.lon)) return false;
    const { x, y } = project(mapLocation);
    return x >= 0 && x <= 100 && y >= 0 && y <= 100;
  });

  return (
    <section className="wall-map" aria-label="Cartina delle guide di viaggio">
      <div className="wall-map-header">
        <h2 className="journal-title">La nostra Europa</h2>
        <span>{mapped.length} {mapped.length === 1 ? "destinazione" : "destinazioni"}</span>
      </div>
      <div className="wall-map-scroll" tabIndex={0} aria-label="Cartina, scorribile quando ingrandita">
        <div className="wall-map-image" style={{ width: `${zoom * 100}%` }}>
          <img src={asset("europa-cartina.webp")} alt="Cartina geografica dell’Europa con confini dei paesi" width="1440" height="960" fetchPriority="high" />
          {mapped.map((destination) => {
            const { x, y } = project(destination.mapLocation);
            return (
              <Link key={destination.slug} to={`/destinazioni/${destination.slug}/`}
                className={`wall-pin ${mapped.length <= 8 ? "wall-pin--named" : ""}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                aria-label={`Apri la guida di ${destination.name}`}>
                <span className="wall-pin-needle" aria-hidden="true" />
                <span className="wall-pin-label">{destination.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="wall-map-footer">
        <span><span className="journal-list-dot" aria-hidden="true" /> Tocca una puntina per aprire la guida</span>
        <div className="wall-map-zoom" aria-label="Zoom cartina">
          <button type="button" aria-label="Riduci cartina" disabled={zoom === 1} onClick={() => setZoom(Math.max(1, zoom - .5))}>−</button>
          <button type="button" aria-label="Ingrandisci cartina" disabled={zoom === 3} onClick={() => setZoom(Math.min(3, zoom + .5))}>+</button>
        </div>
      </div>
    </section>
  );
}
