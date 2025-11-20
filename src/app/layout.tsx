"use client";

import "./globals.css";
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {/* Header */}
          <Header />

          <div className="flex">
            {/* Sidebar */}
            <SidebarProvider>
              <SideBar open={false} />

              {/* MAIN CONTENT */}
              <main className="bg-secondary w-full min-h-screen">
                <SidebarTrigger />

                {/* Clerk Auth Buttons (optional, header дотор эсвэл main-д байлгаж болно) */}
                <div className="flex justify-end items-center p-4 gap-4">
                  <SignedOut>
                    <SignInButton />
                    <SignUpButton>
                      <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                        Sign Up
                      </button>
                    </SignUpButton>
                  </SignedOut>

                  <SignedIn></SignedIn>
                </div>

                {children}
              </main>
            </SidebarProvider>
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
