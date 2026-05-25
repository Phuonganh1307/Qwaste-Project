import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { MasterDataProvider } from "@/lib/context/MasterDataContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QWaste - Machine Realtime Monitoring",
  description: "Enterprise-grade IoT and factory management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex h-screen bg-[#f8fafc] overflow-hidden">
        <MasterDataProvider>
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <TopNavbar />
            <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-4 md:p-6">
              {children}
            </main>
          </div>
        </MasterDataProvider>
      </body>
    </html>
  );
}
