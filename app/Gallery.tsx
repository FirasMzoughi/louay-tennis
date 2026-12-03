import { gallery } from "./site";

export default function Gallery() {
  return (
    <div className="gallery">
      {gallery.map((p) => (
        <figure key={p.src}>
          <img src={p.src} alt={p.alt} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}
