import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Universal Booking Platform',
  description: 'Book services, classes, and rentals with ease',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0EA5E9',
};

const RootLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <html lang="en">
      <head>
        <link rel="dns-prefetch" href="http://localhost:5050" />
        <link rel="preconnect" href="http://localhost:5050" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

export default RootLayout;