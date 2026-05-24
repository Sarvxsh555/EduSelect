import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { AppProviders } from "@/app/providers";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css"

export const metadata: Metadata = {
  title: "EduSelect - College Discovery Platform",
  description: "Search, compare, and shortlist top colleges with a premium student-first experience.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <AppProviders>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </AppProviders>
        </body>
      </html>
    </ClerkProvider>
  );
}
