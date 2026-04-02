import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LanguageProvider } from '@/components/LanguageProvider';

export const metadata: Metadata = {
  title: 'Eka Gunawan — Python Engineer · Data & Automation',
  description:
    'Python Engineer with 3+ years in ETL pipelines, dashboards, ML systems, and Docker-based automation. Based in Taipei, Taiwan.',
  keywords: [
    'Python Engineer',
    'ETL',
    'Data Engineering',
    'PowerBI',
    'Tableau',
    'ML',
    'Docker',
    'Taipei',
  ],
  authors: [{ name: 'Eka Gunawan' }],
  openGraph: {
    title: 'Eka Gunawan — Python Engineer · Data & Automation',
    description: 'ETL · Dashboards · ML · Docker — Taipei, Taiwan.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Anti-flash: apply theme before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(t==='light')document.documentElement.classList.add('light');})()`,
          }}
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body>
        <LanguageProvider><ThemeProvider>{children}</ThemeProvider></LanguageProvider>
      </body>
    </html>
  );
}
