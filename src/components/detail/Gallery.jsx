import { useState } from 'react';

/*
 * Vehicle image gallery: large active image + thumbnail strip. Thumbnails are
 * buttons (keyboard accessible) and update the main image on click/Enter.
 */
export default function Gallery({ images, title }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Main image */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-ink-700/60 bg-ink-900">
        <img
          src={images[active]}
          alt={`${title} — view ${active + 1} of ${images.length}`}
          className="h-full w-full object-cover"
          fetchpriority="high"
        />
      </div>

      {/* Thumbnails */}
      <div className="mt-3 grid grid-cols-4 gap-3">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === active}
            className={`aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all ${
              i === active ? 'border-electric-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
