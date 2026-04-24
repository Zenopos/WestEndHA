import Image from 'next/image';
import { Button } from '@/components/ui/Button';

interface HeroProps {
  headline: string;
  subtext: string;
  bgImage: string;
  logoUrl: string;
  ctaText: string;
  ctaHref: string;
  phoneDisplay: string;
  phoneHref: string;
}

export const Hero = ({
  headline,
  subtext,
  bgImage,
  logoUrl,
  ctaText,
  ctaHref,
  phoneDisplay,
  phoneHref,
}: HeroProps) => {
  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-slate-900 text-white">
      {/* Background Image layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt="HVAC technician servicing a Richmond home"
          fill
          priority
          fetchPriority="high"
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/80" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col px-5 pt-12">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Image
            src={logoUrl}
            alt="West End Heating & Air"
            width={180}
            height={90}
            className="h-auto w-44"
            priority
          />
        </div>

        {/* Top text block */}
        <div className="mx-auto w-full max-w-xl text-center">
          <div className="mb-4 inline-block rounded-full bg-red-600 px-4 py-1 text-sm font-bold uppercase tracking-wide text-white">
            Richmond's Emergency HVAC Experts
          </div>
          <h1 className="mb-4 text-4xl font-black leading-tight sm:text-5xl">
            {headline}
          </h1>
          <p className="mb-8 text-lg font-medium text-slate-200">{subtext}</p>
        </div>

        {/* Spacer pushes CTAs into the bottom 60% (Thumb Zone) */}
        <div className="flex-1" />

        {/* CTA cluster */}
        <div className="mx-auto w-full max-w-xl space-y-4 pb-10">
          <Button label={ctaText} intent="primary" href={ctaHref} fullWidth />
          <Button
            label={`Call ${phoneDisplay}`}
            intent="emergency"
            href={phoneHref}
            fullWidth
          />
          <p className="text-center text-sm text-slate-300">
            Serving Short Pump, Glen Allen, Midlothian & beyond
          </p>
        </div>
      </div>
    </section>
  );
};