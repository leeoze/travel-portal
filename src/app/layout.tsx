import type { Metadata } from 'next';
import './globals.css';
import Layout from '@/components/Layout/Layout';

export const metadata: Metadata = {
  title: 'Voyager — Portal de Viagens',
  description: 'Descubra os destinos mais fascinantes do mundo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
