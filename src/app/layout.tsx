import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";
import SmoothScroll from "@/components/SmoothScroll";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Job Search Platform",
  description: "Find jobs effortlessly with AI-powered candidate matching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <SmoothScroll>
          <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
          <Navbar />
          <main className="flex-1 bg-background relative min-h-screen">
            {children}
          </main>
          <Footer />
          <Toaster position="bottom-right" theme="system" />
          </ThemeProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
