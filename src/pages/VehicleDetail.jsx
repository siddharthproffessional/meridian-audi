import { useParams, Link, Navigate } from 'react-router-dom';
import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Gallery from '../components/detail/Gallery.jsx';
import SpecSheet from '../components/detail/SpecSheet.jsx';
import PaymentCalculator from '../components/detail/PaymentCalculator.jsx';
import SimilarVehicles from '../components/detail/SimilarVehicles.jsx';
import LeadForm from '../components/forms/LeadForm.jsx';
import { getVehicleBySlug, formatPrice } from '../data/inventory.js';
import { site } from '../data/site.js';

const fuelTone = { Electric: 'accent', Hybrid: 'success', Gas: 'neutral' };

export default function VehicleDetail() {
  const { slug } = useParams();
  const vehicle = getVehicleBySlug(slug);

  // Unknown slug → bounce to inventory.
  if (!vehicle) return <Navigate to="/inventory" replace />;

  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  return (
    <>
      <Seo
        title={`${title} ${vehicle.trim}`}
        description={`${vehicle.condition} ${title} ${vehicle.trim} in ${vehicle.exteriorColor} for ${formatPrice(
          vehicle.price
        )} at Meridian Audi in Seattle. ${vehicle.engine}, ${vehicle.drivetrain}.`}
        image={vehicle.images[0]}
      />

      <Container className="pt-24 lg:pt-28">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="py-4 text-sm">
          <ol className="flex flex-wrap items-center gap-1.5 text-slate">
            <li><Link to="/" className="hover:text-electric-300">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/inventory" className="hover:text-electric-300">Inventory</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-mist">{title} {vehicle.trim}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* Left: gallery + specs */}
          <div>
            <Gallery images={vehicle.images} title={`${title} ${vehicle.trim}`} />

            {/* Title block (mobile shows here, desktop in right rail) */}
            <div className="mt-8 lg:hidden">
              <VehicleHeading vehicle={vehicle} title={title} />
            </div>

            <div className="mt-10">
              <SpecSheet vehicle={vehicle} />
            </div>
          </div>

          {/* Right rail: pricing, CTAs, calculator, inquiry */}
          <div className="space-y-6">
            <div className="hidden lg:block">
              <VehicleHeading vehicle={vehicle} title={title} />
            </div>

            {/* Pricing card */}
            <div className="surface-card p-6">
              <p className="text-sm text-slate">Meridian Audi price</p>
              <p className="mt-1 font-display text-4xl font-700 text-paper">{formatPrice(vehicle.price)}</p>
              <div className="mt-5 flex flex-col gap-3">
                <Button href="#inquiry" size="lg">Schedule a test drive</Button>
                <Button href={site.phoneHref} variant="secondary" size="lg">
                  Call {site.phone}
                </Button>
              </div>
            </div>

            <PaymentCalculator price={vehicle.price} />

            {/* Inquiry form */}
            <div id="inquiry" className="surface-card scroll-mt-28 p-6">
              <h3 className="font-display text-lg font-600">Request more info</h3>
              <p className="mt-1 text-sm text-mist">
                Questions about this {vehicle.model}? Send us a note and we’ll be in touch.
              </p>
              <div className="mt-5">
                <LeadForm
                  context={{ vehicle: vehicle.slug, type: 'vehicle-inquiry' }}
                  fields={[
                    'firstName',
                    'lastName',
                    'email',
                    'phone',
                    {
                      name: 'message',
                      label: 'Message',
                      kind: 'textarea',
                      defaultValue: `I'd like more information about the ${title} ${vehicle.trim} (VIN ${vehicle.vin}).`,
                    },
                  ]}
                  submitLabel="Send inquiry"
                  successMessage="Thanks — an Audi specialist will follow up about this vehicle shortly."
                />
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="mt-16">
        <SimilarVehicles current={vehicle} />
      </div>
    </>
  );
}

/* Shared title/badge block (rendered in different spots per breakpoint). */
function VehicleHeading({ vehicle, title }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <Badge tone={vehicle.condition === 'New' ? 'accent' : 'default'}>{vehicle.condition}</Badge>
        <Badge tone={fuelTone[vehicle.fuelType]}>{vehicle.fuelType}</Badge>
        <Badge tone="neutral">{vehicle.bodyType}</Badge>
      </div>
      <p className="text-sm font-semibold uppercase tracking-eyebrow text-slate">{vehicle.trim}</p>
      <h1 className="mt-1 text-display-md">{title}</h1>
      <p className="mt-2 text-mist">
        {vehicle.engine} · {vehicle.drivetrain} · {vehicle.exteriorColor}
      </p>
    </div>
  );
}
