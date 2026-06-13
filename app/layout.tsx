import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ProActive Alpha | פתרונות תעשייתיים מתקדמים",
  description:
    "ProActive Alpha — אספקה הנדסית, לוגיסטיקה וליווי מקצועי לתעשייה כבדה ומתקדמת.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#070606",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${heebo.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full touch-manipulation font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
