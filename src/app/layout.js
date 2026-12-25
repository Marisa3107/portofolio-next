import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://portofolio-next-marisa-al-zahra.vercel.app"),
  title: {
    default: "Marisa Al Zahra | Portofolio",
    template: "%s | Marisa Al Zahra",
  },
  description: "Portofolio Marisa Al Zahra, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
  openGraph: {
    title: "Marisa Al Zahra | Portofolio",
    description: "Portofolio Marisa Al Zahra, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
    url: "/",
    siteName: "Portofolio Marisa Al Zahra",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        {children}
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}