import type { Metadata } from "next";
import Link from "next/link";
import { products } from "../lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Akshar Machine Tools — a manufacturer of precision lathe machines, slotting machines, band saws, and radial drilling machines.",
};

const values = [
  {
    icon: "🎯",
    title: "Precision First",
    description:
      "Every machine leaves our factory having passed dimensional and functional checks. Hardened beds, precision-ground spindles, and quality bearings are standard — not upgrades.",
  },
  {
    icon: "🔩",
    title: "Quality Components",
    description:
      "We specify SKF and Timken bearings, hardened and ground leadscrews, and high-grade cast iron beds because downtime costs you far more than the machine.",
  },
  {
    icon: "🛠️",
    title: "Full Accessory Support",
    description:
      "Standard accessories are included; a comprehensive extra accessories list means you can configure the machine for your exact application — not a generic one.",
  },
  {
    icon: "🤝",
    title: "Direct Support",
    description:
      "Buy direct from the manufacturer and get direct technical support. Our team understands every machine we build.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300">About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">About Akshar Machine Tools</h1>
          <p className="text-teal-200 text-lg max-w-2xl">
            Manufacturer of precision lathe machines, slotting machines, band saw machines, and radial drilling machines.
          </p>
        </div>
      </section>

      {/* About content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Who We Are</h2>
          <div className="space-y-5 text-slate-600 text-lg leading-relaxed">
            <p>
              Akshar Machine Tools is a dedicated manufacturer of workshop and production machine tools.
              Our product range spans light-duty and heavy-duty lathe machines, slotting machines,
              horizontal band saw machines, and radial drilling machines — designed and built to serve
              tool rooms, fabrication workshops, and production facilities.
            </p>
            <p>
              Every machine in the Akshar range is built with longevity in mind. Hardened and ground
              beds, precision spindles, quality bearings, and robust cast iron construction mean our
              machines deliver accurate results year after year — even in high-cycle production environments.
            </p>
            <p>
              We offer three grades of lathe machine to match your budget and requirement: the AL series
              (light duty), the MLM oil-gear series (medium duty with hardness gear), and the HLM heavy
              duty series — which covers bed lengths from 5′-6″ all the way to 12′. All models are
              available with a comprehensive selection of standard and extra accessories, as well as
              speciality options such as hardened beds (391 BHM), Norton gearbox, and heavy cross slides.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-10">Our Commitments</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-10">Our Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/categories/${product.slug}`}
                className="group flex items-center gap-4 p-5 rounded border border-slate-200 bg-white hover:border-teal-300 hover:shadow-sm transition-all"
              >
                <span className="text-3xl shrink-0">{product.icon}</span>
                <div className="flex-1">
                  <div className="font-bold text-slate-800">{product.name}</div>
                  <div className="text-sm text-slate-500">
                    {product.series.map((s) => s.subtitle ?? s.name).join(" · ")}
                  </div>
                </div>
                <svg
                  className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black mb-4">Ready to enquire?</h2>
          <p className="text-slate-400 text-sm mb-8 max-w-lg mx-auto">
            Reach out to the Akshar team for pricing, lead times, and technical guidance on the right machine for your application.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 px-7 py-3 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded text-sm transition-colors"
            >
              Browse All Products
            </Link>
            <Link
              href="/categories/lathe-machines"
              className="inline-flex items-center gap-2 px-7 py-3 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold rounded text-sm transition-colors"
            >
              View Lathe Specifications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
