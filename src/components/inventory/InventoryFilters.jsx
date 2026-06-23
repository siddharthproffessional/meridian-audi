import { Select } from '../ui/Field.jsx';
import { uniqueValues, priceBounds, formatPrice } from '../../data/inventory.js';

/*
 * Faceted filter panel. Rendered as a sidebar on desktop and inside a
 * collapsible drawer on mobile (controlled by the page). Every control is a
 * native form element, so it's fully keyboard-navigable for free.
 */

// Pre-compute facet option lists once at module load (data is static).
const facets = {
  model: uniqueValues('model'),
  trim: uniqueValues('trim'),
  year: uniqueValues('year').sort((a, b) => b - a),
  bodyType: uniqueValues('bodyType'),
  fuelType: uniqueValues('fuelType'),
  exteriorColor: uniqueValues('exteriorColor'),
};

function FilterSelect({ id, label, value, options, onChange, formatOption }) {
  return (
    <Select id={id} label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">All</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {formatOption ? formatOption(o) : o}
        </option>
      ))}
    </Select>
  );
}

export default function InventoryFilters({ filters, setFilter }) {
  return (
    <div className="space-y-5">
      {/* New vs. Certified — segmented toggle */}
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-mist">Condition</legend>
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-ink-600 bg-ink-900 p-1">
          {['', 'New', 'Certified'].map((c) => {
            const active = filters.condition === c;
            return (
              <button
                key={c || 'all'}
                type="button"
                onClick={() => setFilter('condition', c)}
                aria-pressed={active}
                className={`rounded-lg px-2 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-electric text-ink-950' : 'text-mist hover:text-paper'
                }`}
              >
                {c || 'All'}
              </button>
            );
          })}
        </div>
      </fieldset>

      <FilterSelect id="f-model" label="Model" value={filters.model} options={facets.model} onChange={(v) => setFilter('model', v)} />
      <FilterSelect id="f-trim" label="Trim" value={filters.trim} options={facets.trim} onChange={(v) => setFilter('trim', v)} />
      <FilterSelect id="f-body" label="Body type" value={filters.bodyType} options={facets.bodyType} onChange={(v) => setFilter('bodyType', v)} />
      <FilterSelect id="f-fuel" label="Fuel type" value={filters.fuelType} options={facets.fuelType} onChange={(v) => setFilter('fuelType', v)} />
      <FilterSelect id="f-year" label="Year" value={filters.year} options={facets.year} onChange={(v) => setFilter('year', v)} />
      <FilterSelect id="f-color" label="Exterior color" value={filters.exteriorColor} options={facets.exteriorColor} onChange={(v) => setFilter('exteriorColor', v)} />

      {/* Price range — single upper-bound slider */}
      <div>
        <label htmlFor="f-price" className="mb-2 flex items-center justify-between text-sm font-medium text-mist">
          <span>Max price</span>
          <span className="font-display font-600 text-electric-300">
            {filters.maxPrice ? formatPrice(Number(filters.maxPrice)) : 'Any'}
          </span>
        </label>
        <input
          id="f-price"
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={1000}
          value={filters.maxPrice || priceBounds.max}
          onChange={(e) => {
            const v = Number(e.target.value);
            // Treat "max" as no constraint so the chip doesn't show for the full range.
            setFilter('maxPrice', v >= priceBounds.max ? '' : String(v));
          }}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink-600 accent-electric-500"
          aria-valuetext={filters.maxPrice ? formatPrice(Number(filters.maxPrice)) : 'Any price'}
        />
        <div className="mt-1.5 flex justify-between text-xs text-slate-dim">
          <span>{formatPrice(priceBounds.min)}</span>
          <span>{formatPrice(priceBounds.max)}+</span>
        </div>
      </div>
    </div>
  );
}
