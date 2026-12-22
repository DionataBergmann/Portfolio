import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Dionatã Bergmann",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="antialiased">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center font-sans">
        <p className="text-6xl font-bold text-tertiary-200">404</p>
        <p className="text-lg">Page not found · Página não encontrada</p>
        <div className="mt-2 flex gap-3">
          <Link href="/en" className="rounded-md bg-white px-4 py-2 text-sm font-bold text-primary-800 hover:bg-tertiary-100">
            Home
          </Link>
          <Link href="/pt" className="rounded-md border border-white/70 px-4 py-2 text-sm font-bold hover:bg-white/10">
            Início
          </Link>
        </div>
      </body>
    </html>
  );
}
