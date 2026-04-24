export const siteData = {
  businessName: 'West End Heating & Air',
  phone: '8042884747',
  phoneFormatted: '(804) 288-4747',
  primaryColor: '#FFA500',
  heroHeadline: 'Fast, Same-Day or Next-Day Service Available',
  heroSubtext: 'Your Heating & Cooling Professionals',
  heroBgImage:
    'https://www.westendheatingandair.com/wp-content/uploads/2026/01/AmSt-Heatpump-Unload_060122205913.jpg',
  logoUrl:
    'https://www.westendheatingandair.com/wp-content/uploads/2024/09/WEHA_9.10.24-Social-FB2-e1758037586399.png',
  ctaText: 'Request Service Today',
  uspList: [
    'Top-rated HVAC company in Henrico, VA',
    'Fast response times for service requests',
    'Thorough, hands-on work with personal attention',
  ],
  painPoints: [
    'Emergency HVAC services in Richmond',
    'Quick response for heating services during cold temperatures',
    'Reliable cooling services during high summer heat',
  ],
  services: [
    {
      title: 'Cooling',
      slug: 'cooling',
      description:
        'Get top-notch AC repair and full system service for home comfort.',
      iconUrl:
        'https://www.westendheatingandair.com/wp-content/uploads/2023/04/icons-hero-orange3-03.svg',
    },
    {
      title: 'Heating',
      slug: 'heating',
      description:
        'Expert furnace repair, maintenance, and installation for warm winters.',
      iconUrl:
        'https://www.westendheatingandair.com/wp-content/uploads/2023/04/icons-heating-Recovered-orange-05.svg',
    },
    {
      title: 'Water Heater',
      slug: 'water-heater',
      description:
        'Fast and reliable water heater repair and replacement services.',
      iconUrl:
        'https://www.westendheatingandair.com/wp-content/uploads/2023/04/icons-heating-Recovered-orange-04.svg',
    },
  ],
  socialProof: {
    reviewCount: '500+',
    averageRating: '4.9/5',
    trustBadges: ['American Standard Customer Care Dealer'],
  },
  neighborhoods: [
    'Glen Allen',
    'Goochland',
    'Manakin-Sabot',
    'Midlothian',
    'Tuckahoe',
    'Short Pump',
    'Mechanicsville',
    'Wyndham',
    'Twin Hickory',
    'Rockville',
    'Lakeside',
    'Atlee',
    'Dumbarton',
    'Chamberlayne',
  ],
  zipCodes: ['23229', '23228', '23233', '23059', '23113', '23233'],
};

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://westendheatingandair.com',
    name: siteData.businessName,
    image: siteData.logoUrl,
    telephone: siteData.phoneFormatted,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Richmond',
      addressRegion: 'VA',
      addressCountry: 'US',
    },
    url: 'https://westendheatingandair.com',
    serviceType: [
      'Heating',
      'Cooling',
      'Water Heater Repair',
      'HVAC Maintenance',
    ],
    areaServed: siteData.neighborhoods.map((n) => ({
      '@type': 'City',
      name: n,
      containedInPlace: {
        '@type': 'State',
        name: 'Virginia',
      },
    })),
  };
}