import { Hero } from '@/components/Hero';
import { PainSection } from '@/components/PainSection';
import { ServiceGrid } from '@/components/ServiceGrid';
import { TrustSection } from '@/components/TrustSection';
import { FooterCTA } from '@/components/FooterCTA';
import { CallFAB } from '@/components/CallFAB';
import { siteData } from '@/lib/siteData';

export default function HomePage() {
  const painPoints = [
    {
      title: 'Furnace Failure During a Midlothian Freeze',
      description:
        'Your furnace quits at 2 AM when the wind chill hits 10°F in Lakeside. No heat means frozen pipes, unsafe sleeping conditions, and emergency hotel bills.',
    },
    {
      title: 'A/C Breakdown in Glen Allen Summer Heat',
      description:
        'When temperatures hit 95°F in Glen Allen with 80% humidity, a failing AC unit turns your home into a sauna. Heat exposure puts your family at risk.',
    },
    {
      title: 'Water Heater Leaks in Short Pump Basements',
      description:
        'A cracked water heater floods your garage in Short Pump and leaves you with no hot water for showers, dishes, or laundry.',
    },
  ];

  return (
    <main>
      <Hero
        headline={siteData.heroHeadline}
        subtext={siteData.heroSubtext}
        bgImage={siteData.heroBgImage}
        logoUrl={siteData.logoUrl}
        ctaText={siteData.ctaText}
        ctaHref="#contact"
        phoneDisplay={siteData.phoneFormatted}
        phoneHref={`tel:${siteData.phone}`}
      />

      <PainSection painPoints={painPoints} />

      <ServiceGrid services={siteData.services} />

      <TrustSection
        reviewCount={siteData.socialProof.reviewCount}
        averageRating={siteData.socialProof.averageRating}
        trustBadges={siteData.socialProof.trustBadges}
      />

      <FooterCTA
        phoneDisplay={siteData.phoneFormatted}
        phoneHref={`tel:${siteData.phone}`}
        ctaText={siteData.ctaText}
      />

      <CallFAB phone={siteData.phone} />
    </main>
  );
}