import VehicleCard from './VehicleCard.jsx';
import Button from '../ui/Button.jsx';

/* Responsive grid of vehicle cards, with an empty state. */
export default function InventoryGrid({ vehicles, onClear }) {
  if (vehicles.length === 0) {
    return (
      <div className="surface-card flex flex-col items-center gap-4 px-6 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-800 text-slate">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M16 16l5 5" strokeLinecap="round" />
          </svg>
        </span>
        <div>
          <h3 className="font-display text-xl font-600 text-paper">No vehicles match those filters</h3>
          <p className="mt-2 text-sm text-mist">Try widening your price range or clearing a filter.</p>
        </div>
        <Button onClick={onClear} variant="secondary" size="md">
          Clear all filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {vehicles.map((v) => (
        <VehicleCard key={v.id} vehicle={v} />
      ))}
    </div>
  );
}
