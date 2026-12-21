import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Patrick_Hand } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-jetbrains-mono",
});

const patrickHand = Patrick_Hand({
  subsets: ["vietnamese", "latin"],
  weight: ["400"],
  variable: "--font-patrick-hand",
});

export const metadata: Metadata = {
  title: "Gacha Topia • Pixel Chiến Thú Match-3",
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
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable} ${patrickHand.variable}`}
    >
      <body className="font-sans antialiased arcade-bg text-slate-100 selection:bg-yellow-400/30 selection:text-yellow-200">
        {children}
      </body>
    </html>
  );
}
