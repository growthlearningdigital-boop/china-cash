import './globals.css';

export const metadata = {
  title: 'China Cash, achète en Chine et revends chez toi',
  description: 'Formation au sourcing depuis la Chine : Alibaba, 1688, Taobao et Pinduoduo.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Poppins:wght@600;700;800&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
