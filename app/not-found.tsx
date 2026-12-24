import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#fcfcfd] flex flex-col items-center justify-center text-center px-6">
      <p className="text-8xl md:text-9xl font-black tracking-tighter text-indigo-600">404</p>
      <h1 className="mt-4 text-3xl md:text-4xl font-black tracking-tight text-slate-900">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-3 max-w-md text-slate-500 font-medium">
        The link may be old or mistyped. Your invoices and data are safe.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link href="/" className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors">
          Go to homepage
        </Link>
        <Link href="/contact" className="px-6 py-3 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-900 font-bold transition-colors">
          Report a broken link
        </Link>
      </div>
    </main>
  );
}
