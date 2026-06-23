import { Link } from 'react-router-dom';
import { Badge } from '../ui/Badge.jsx';
import { formatPrice, formatMileage } from '../../data/inventory.js';

/*
 * Vehicle listing card. Shared by the Inventory grid, the home Featured
 * carousel, and Similar Vehicles. Image uses a fixed 16/10 ratio + object-cover
 * for consistent cropping, lazy-loads, and zooms subtly on hover with an
 * accent border lift.
 */
const fuelTone = { Electric: 'accent', Hybrid: 'success', Gas: 'neutral' };

export default function VehicleCard({ vehicle }) {
  const { slug, year, make, model, trim, price, mileage, exteriorColor, condition, fuelType, images, bodyType, drivetrain } = vehicle;
  const title = `${year} ${make} ${model}`;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-ink-700/60 bg-ink-850 transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-electric-500/50 hover:shadow-lift">
      <Link to={`/inventory/${slug}`} className="flex flex-1 flex-col focus-visible:outline-none">
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
          <img
            src={images[0]}
            alt={`${title} ${trim} in ${exteriorColor}, ${bodyType}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />
          {/* Top-left status badges */}
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge tone={condition === 'New' ? 'accent' : 'default'}>{condition}</Badge>
            <Badge tone={fuelTone[fuelType]}>{fuelType}</Badge>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-slate">{trim}</p>
          <h3 className="mt-1 font-display text-lg font-600 leading-snug text-paper transition-colors group-hover:text-electric-300">
            {title}
          </h3>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <div>
              <dt className="sr-only">Mileage</dt>
              <dd className="text-mist">{formatMileage(mileage)}</dd>
            </div>
            <div className="text-right">
              <dt className="sr-only">Drivetrain</dt>
              <dd className="text-mist">{drivetrain}</dd>
            </div>
            <div className="col-span-2">
              <dt className="sr-only">Exterior color</dt>
              <dd className="text-slate">{exteriorColor}</dd>
            </div>
          </dl>

          <div className="mt-auto flex items-end justify-between pt-5">
            <div>
              <p className="text-xs text-slate">Starting at</p>
              <p className="font-display text-xl font-700 text-paper">{formatPrice(price)}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-electric-300 transition-transform duration-300 group-hover:translate-x-0.5">
              View
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
