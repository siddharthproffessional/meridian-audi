import Container from '../ui/Container.jsx';
import VehicleCard from '../inventory/VehicleCard.jsx';
import { inventory } from '../../data/inventory.js';

/*
 * Similar-vehicles module. Scores other vehicles by body-type match (+2) and
 * price proximity (within ~25% band, +1), then shows the top matches.
 */
export default function SimilarVehicles({ current }) {
  const band = current.price * 0.25;

  const similar = inventory
    .filter((v) => v.id !== current.id)
    .map((v) => {
      let score = 0;
      if (v.bodyType === current.bodyType) score += 2;
      if (Math.abs(v.price - current.price) <= band) score += 1;
      if (v.fuelType === current.fuelType) score += 1;
      return { v, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || Math.abs(a.v.price - current.price) - Math.abs(b.v.price - current.price))
    .slice(0, 3)
    .map((x) => x.v);

  if (similar.length === 0) return null;

  return (
    <section className="border-t border-ink-700/60 bg-ink-900 py-section">
      <Container>
        <h2 className="text-display-md">You may also like</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </Container>
    </section>
  );
}
