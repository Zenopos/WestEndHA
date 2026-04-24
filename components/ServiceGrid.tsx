import Image from 'next/image';
import { LocalAnchor } from '@/components/ui/LocalAnchor';

interface Service {
  title: string;
  slug: string;
  description: string;
  iconUrl: string;
}

interface ServiceGridProps {
  services: Service[];
}

const ROTATION_NEIGHBORHOODS = [
  'Short Pump',
  'Midlothian',
  'Glen Allen',
];

export const ServiceGrid = ({ services }: ServiceGridProps) => {
  return (
    <section className="bg-slate-50 px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-black text-slate-900">
            Same-Day HVAC & Water Heater Experts in Richmond, VA
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Whether you need emergency AC repair in Short Pump or a new furnace
            in Mechanicsville, West End Heating & Air delivers fast,
            professional service.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <article
              key={service.slug}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="relative h-14 w-14">
                  <Image
                    src={service.iconUrl}
                    alt={`${service.title} Icon`}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="rounded-full bg-nucleus-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-nucleus-primary">
                  Available Now
                </span>
              </div>
              <LocalAnchor
                service={service.title}
                neighborhood={
                  ROTATION_NEIGHBORHOODS[idx % ROTATION_NEIGHBORHOODS.length]
                }
              />
              <p className="mt-3 leading-relaxed text-slate-600">
                {service.description}
              </p>
              <a
                href={`#${service.slug}`}
                className="mt-5 inline-block py-2 text-sm font-bold text-blue-600 hover:underline"
              >
                Learn more →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};