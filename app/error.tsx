"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen bg-[#fcfcfd] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-slate-500 font-medium">
        This page could not load. Try again, or come back in a few minutes.
      </p>
      <button
        onClick={reset}
        className="mt-8 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors cursor-pointer"
      >
        Try again
      </button>
    </main>
  );
}
