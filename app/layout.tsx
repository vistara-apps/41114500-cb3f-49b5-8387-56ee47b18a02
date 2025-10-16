import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./components/Providers";

export const metadata: Metadata = {
  title: "WellnessBase - Personalized wellness, powered by AI",
  description: "Achieve sustainable health goals with AI-driven plans, community support, and onchain achievements on Base.",
  openGraph: {
    title: "WellnessBase",
    description: "Personalized wellness, powered by AI, on Base.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
