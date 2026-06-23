import { useRef } from 'react';
import Container from '../ui/Container.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Button from '../ui/Button.jsx';
import VehicleCard from '../inventory/VehicleCard.jsx';
import { inventory } from '../../data/inventory.js';

/*
 * New-arrivals carousel. Horizontal scroll-snap track with prev/next controls
 * that scroll by one card width. Picks the newest, lowest-mileage New vehicles.
 */
const featured = inventory
  .filter((v) => v.condition === 'New')
  .sort((a, b) => b.year - a.year || a.mileage - b.mileage)
  .slice(0, 8);

export default function FeaturedCarousel() {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-card]');
    const amount = card ? card.offsetWidth + 20 : 320;
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <section className="py-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Just Arrived"
            title="New arrivals on the floor"
            intro="Freshly delivered and ready for a test drive. Hand-picked from this week’s inventory."
          />
          <div className="flex items-center gap-3">
            <div className="hidden gap-2 sm:flex">
              <CarouselBtn dir={-1} onClick={() => scrollBy(-1)} label="Previous vehicles" />
              <CarouselBtn dir={1} onClick={() => scrollBy(1)} label="Next vehicles" />
            </div>
            <Button to="/inventory" variant="secondary" size="md">
              View all
            </Button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {featured.map((v) => (
            <div
              key={v.id}
              data-card
              className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]"
            >
              <VehicleCard vehicle={v} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CarouselBtn({ dir, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-600 text-mist transition-colors hover:border-electric-400 hover:text-electric-300"
    >
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={dir < 0 ? 'rotate-180' : ''}>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
