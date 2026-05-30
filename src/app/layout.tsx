import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Willa Anna Maria - Your Tranquil Holiday Retreat in Nałęczów',
  description: 'Discover Willa Anna Maria, a 3-star hotel offering cozy rooms for rent in Bochotnica, Nałęczów. Perfect for relaxing holidays with private patios and amazing views. Book your serene getaway today!',
  keywords: ["Willa Anna Maria, hotel, Nałęczów, Bochotnica, rooms for rent, holiday, rest, guesthouse, accommodation, Poland, tranquil, getaway, reviews, availability"],
  openGraph: {
    "title": "Willa Anna Maria - Tranquil Retreat",
    "description": "Your serene escape for unforgettable holidays and restful moments in the heart of Nałęczów. Experience comfort, peace, and natural beauty.",
    "url": "https://www.willaannamaria.com",
    "siteName": "Willa Anna Maria",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/neoclassical-pavilion-parc-del-laberint-de-horta_1398-2204.jpg",
        "alt": "Exterior view of Willa Anna Maria"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Willa Anna Maria - Tranquil Retreat",
    "description": "Your serene escape for unforgettable holidays and restful moments in the heart of Nałęczów. Experience comfort, peace, and natural beauty.",
    "images": [
      "http://img.b2bpic.net/free-photo/neoclassical-pavilion-parc-del-laberint-de-horta_1398-2204.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
