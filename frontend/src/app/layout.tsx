import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akademifit Personal Training Studio | Beşiktaş, İstanbul",
  description:
    "Beşiktaş Nisbetiye'de profesyonel kişisel antrenman stüdyosu. Birebir antrenman, grup dersleri ve beslenme koçluğu. Ücretsiz danışma için hemen randevu alın.",
  keywords:
    "personal trainer Beşiktaş, fitness studio Nisbetiye, personal training Istanbul, kişisel antrenör, spor salonu Beşiktaş",
  openGraph: {
    title: "Akademifit Personal Training Studio",
    description:
      "Beşiktaş Nisbetiye'de profesyonel kişisel antrenman stüdyosu.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}        <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=d7afbf19-08c5-40db-8295-f59cd7ec45d6" defer></script>
      </body>
    </html>
  );
}
