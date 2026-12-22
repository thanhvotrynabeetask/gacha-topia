import type { Metadata } from "next";
import { Baloo_2, Be_Vietnam_Pro, Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
});

const baloo2 = Baloo_2({
  subsets: ["vietnamese", "latin"],
  variable: "--font-baloo-2",
});

const vt323 = VT323({
  subsets: ["vietnamese", "latin"],
  weight: ["400"],
  variable: "--font-vt323",
});

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-press-start",
});

export const metadata: Metadata = {
  title: "Gacha Topia • Chiến Thú Pixel Match-3",
  description:
    "Web game Gacha chiến thú Pixel kết hợp giải đố Match-3 Ngũ hành lấy cảm hứng từ Pokiwar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${baloo2.variable} ${vt323.variable} ${pressStart2P.variable}`}
    >
      <body className="font-sans antialiased fantasy-bg text-[#fdf4e3] selection:bg-amber-400/35 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}
