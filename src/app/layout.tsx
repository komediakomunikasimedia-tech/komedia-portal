import type { Metadata } from "next";
import { Inter, Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KOMEDIA — Stories Beyond the Surface",
    template: "%s | KOMEDIA",
  },
  description:
    "KOMEDIA (Komunikasi Media): portal feature journalism dengan tagline Stories Beyond the Surface. Mengulas rubrik Society & Culture, Environment & Public Spaces, Lifestyle, dan Human Interest.",
  icons: {
    icon: [
      { url: "/logo-komedia.jpg", type: "image/jpeg", sizes: "any" },
      { url: "/logo-komedia.jpg", type: "image/jpeg", sizes: "32x32" },
    ],
    shortcut: [{ url: "/logo-komedia.jpg", type: "image/jpeg" }],
    apple: [{ url: "/logo-komedia.jpg", type: "image/jpeg", sizes: "180x180" }],
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('komedia-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakartaSans.variable} ${lora.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased transition-colors duration-200 selection:bg-[#F9B825] selection:text-[#1C193F]">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
