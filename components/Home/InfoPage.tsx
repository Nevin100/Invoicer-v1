import Link from "next/link";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

/** Shell for simple public pages: navbar, breadcrumb, one h1, footer. */
export default function InfoPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#fcfcfd] min-h-screen antialiased">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}${path}` },
          ],
        }}
      />
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-500 mb-6">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-indigo-600">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-900">{title}</li>
          </ol>
        </nav>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">{title}</h1>
        <p className="mt-4 text-lg text-slate-500 font-medium leading-relaxed">{intro}</p>
        <div className="mt-12">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
