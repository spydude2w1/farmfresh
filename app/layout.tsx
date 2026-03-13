import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';

export const metadata = {
  title: 'Farm-Fresh Mangoes - Direct to Bangalore',
  description: 'Harvested in the morning, delivered fresh to Bangalore. Pre-book your organically grown Alphonso, Totapuri, and Rumani mangoes.',
  openGraph: {
    title: 'Farm-Fresh Mangoes - Direct to Bangalore',
    description: 'Harvested in the morning, delivered fresh to Bangalore.',
    images: ['/images/og-image.jpg'],
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="bg-cream text-text-dark font-sans antialiased selection:bg-amber-light/30">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
