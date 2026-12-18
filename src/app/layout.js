import './aurora/base.css';

export const metadata = {
  title: 'Shristi Sharan · Software Engineer · Ads, Health AI & Genomics',
  description: 'Shristi Sharan, software engineer at Google building AI for ads by day, and open-source health AI and genomics agents on her 20%.',
  openGraph: {
    title: 'Shristi Sharan · Software Engineer',
    description: 'Building AI for ads at Google, and open-source AI for health and genomics.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Caveat:wght@600&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
