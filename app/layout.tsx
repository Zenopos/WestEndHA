import type { Metadata } from 'next';
import { generateLocalBusinessSchema } from '@/lib/siteData';
import './globals.css';

export const metadata: Metadata = {
  title: 'West End Heating & Air | Same-Day HVAC in Richmond, VA',
  description:
    'Top-rated HVAC company in Henrico, VA. Fast, same-day or next-day heating and cooling repair across Richmond, Glen Allen, Short Pump & Midlothian.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = generateLocalBusinessSchema();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}