import { Button } from '@/components/ui/Button';

interface FooterCTAProps {
  phoneDisplay: string;
  phoneHref: string;
  ctaText: string;
}

export const FooterCTA = ({
  phoneDisplay,
  phoneHref,
  ctaText,
}: FooterCTAProps) => {
  return (
    <section id="contact" className="bg-slate-900 px-5 py-16 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mb-4 text-3xl font-black">
          Stop Shivering. Stop Sweating. Start Fixing in Richmond, VA.
        </h2>
        <p className="mb-8 text-lg text-slate-300">
          Call West End Heating & Air today and get same-day service in
          Richmond, Glen Allen, Short Pump, and beyond.
        </p>

        <div className="mx-auto w-full max-w-md space-y-4">
          <Button
            label={ctaText}
            intent="primary"
            href="#contact"
            fullWidth
          />
          <Button
            label={`Call ${phoneDisplay}`}
            intent="secondary"
            href={phoneHref}
            fullWidth
          />
        </div>

        <p className="mt-8 text-sm text-slate-400">
          Serving Midlothian, Tuckahoe, Mechanicsville, Wyndham & all
          surrounding Richmond, VA neighborhoods.
        </p>
      </div>
    </section>
  );
};