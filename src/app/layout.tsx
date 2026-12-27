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
    default: "KOMEDIA — Stories Behind Headline & Fresh Perspectives",
    template: "%s | KOMEDIA",
  },
  description:
    "Portal feature journalism seputar Sociocultural Issues: hangat, menghibur, dan tajam. Mengusung Stories Behind Headline & Fresh Perspectives lewat kanal Society, Culture, Environment & Public Space, dan Human Interest.",
  icons: {
    icon: [
      { url: "/icon-komedia.png", type: "image/png" },
    ],
    shortcut: "/icon-komedia.png",
    apple: "/icon-komedia.png",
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
      <body className="min-h-screen antialiased transition-colors duration-200 selection:bg-[#F7C325] selection:text-[#19113B]">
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
