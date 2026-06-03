import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { CommandPalette } from "@/components/command-palette";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rohan Chougala | Full Stack Developer",
  description: "Computer Science Engineer specializing in MERN Stack, scalable web applications, and modern cloud deployment.",
  keywords: ["Rohan Chougala", "Full Stack Developer", "MERN Stack", "Next.js", "React", "Portfolio"],
  authors: [{ name: "Rohan Chougala" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rohanchougala.com",
    title: "Rohan Chougala | Full Stack Developer",
    description: "Computer Science Engineer specializing in MERN Stack, scalable web applications, and modern cloud deployment.",
    siteName: "Rohan Chougala Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col no-scrollbar selection:bg-white/20 bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CustomCursor />
          <ScrollProgress />
          <CommandPalette />
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
