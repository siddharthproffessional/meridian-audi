import { formatMileage } from '../../data/inventory.js';

/* Full specification table for the vehicle detail page. */
export default function SpecSheet({ vehicle }) {
  const specs = [
    ['Condition', vehicle.condition],
    ['Body type', vehicle.bodyType],
    ['Mileage', formatMileage(vehicle.mileage)],
    ['Engine', vehicle.engine],
    ['Fuel type', vehicle.fuelType],
    ['Efficiency / range', vehicle.mpgOrRange],
    ['Drivetrain', vehicle.drivetrain],
    ['Transmission', vehicle.transmission],
    ['Exterior color', vehicle.exteriorColor],
    ['Interior color', vehicle.interiorColor],
    ['VIN', vehicle.vin],
  ];

  return (
    <div>
      <h2 className="font-display text-display-sm">Specifications</h2>
      <dl className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-ink-700/60 bg-ink-700/60 sm:grid-cols-2">
        {specs.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 bg-ink-850 px-5 py-3.5">
            <dt className="text-sm text-slate">{label}</dt>
            <dd className="text-right text-sm font-medium text-paper">{value}</dd>
          </div>
        ))}
      </dl>

      {/* Features */}
      <h3 className="mt-10 font-display text-lg font-600">Key features</h3>
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {vehicle.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-mist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-electric-400" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
