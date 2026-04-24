import { LocalAnchor } from '@/components/ui/LocalAnchor';

interface PainPoint {
  title: string;
  description: string;
}

interface PainSectionProps {
  painPoints: PainPoint[];
}

export const PainSection = ({ painPoints }: PainSectionProps) => {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <LocalAnchor
            service="Emergency HVAC Repair"
            neighborhood="Richmond, VA"
          />
          <p className="mt-4 text-lg text-slate-600">
            When the temperature drops below freezing in Lakeside or the summer
            humidity hits 90% in Glen Allen, a broken HVAC system isn't just
            uncomfortable — it's dangerous.
          </p>
        </div>

        <div className="space-y-6">
          {painPoints.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-2xl text-red-600">
                ⚠
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {point.title}
                </h3>
                <p className="mt-1 text-slate-600">{point.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-slate-900 p-8 text-white">
          <p className="text-xl font-black">
            Don't Wait. Every Minute Counts.
          </p>
          <p className="mt-3 text-slate-300">
            Delaying service costs you comfort, money, and peace of mind. West
            End Heating & Air offers same-day response across Henrico County
            and beyond.
          </p>
        </div>
      </div>
    </section>
  );
};