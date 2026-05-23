import Link from "next/link";
import Image from "next/image";
import { products } from "./lib/data";
import ProductImage from "./components/ProductImage";

const highlights = [
  {
    svg: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Manufacturer Direct",
    description:
      "Buy factory-direct from Akshar Machine Tools. No middlemen — competitive pricing with direct technical support from our engineering team.",
  },
  {
    svg: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Precision Engineered",
    description:
      "Hardened beds, SKF/Timken bearings, and precision-ground components ensure accuracy and long service life on every machine we produce.",
  },
  {
    svg: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: "Customisation Available",
    description:
      "Standard and special accessories, extra attachments, and bespoke configurations available. Tell us your requirements.",
  },
];

const stats = [
  { value: "4", label: "Product Lines" },
  { value: "15+", label: "Machine Models" },
  { value: "3", label: "Lathe Series" },
  { value: "Direct", label: "From Manufacturer" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <Image
          src="/images/hero-bg.jpg"
          alt="Akshar Machine Tools workshop"
          fill
          priority
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Akshar Machine Tools — Manufacturer &amp; Supplier
            </p>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-5">
              Precision Machine Tools<br />
              <span className="text-teal-400">for Metalworking &amp; Production</span>
            </h1>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-2xl">
              Lathe machines, slotting machines, band saws, and radial drilling machines —
              engineered for workshops and industry that demand accuracy, reliability, and long service life.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/categories"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded text-sm transition-colors"
              >
                Explore Products
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-7 py-3 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold rounded text-sm transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Stats bar */}
      <section className="bg-slate-800 border-y border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-700">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center py-5 px-4">
                <div className="text-2xl font-black text-teal-400">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-0.5 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Range */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-teal-600 text-xs font-semibold uppercase tracking-widest mb-2">Our Range</p>
            <h2 className="text-3xl font-black text-slate-900">Machine Tool Products</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/categories/${product.slug}`}
                className="group bg-white border border-slate-200 rounded overflow-hidden hover:shadow-lg hover:border-teal-300 transition-all duration-200"
              >
                <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                  <ProductImage src={product.image ?? ""} alt={product.name} icon={product.icon} />
                </div>
                <div className="p-5 border-t border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 mb-1">{product.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{product.tagline}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {product.series.length} series &middot; {product.series.reduce((n, s) => n + s.models.length, 0)} models
                    </span>
                    <span className="inline-flex items-center gap-1 text-teal-600 text-sm font-semibold group-hover:text-teal-500">
                      View Specs
                      <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 px-7 py-3 border border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-600 font-semibold rounded text-sm transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Akshar */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-teal-600 text-xs font-semibold uppercase tracking-widest mb-2">Why Choose Us</p>
            <h2 className="text-3xl font-black text-slate-900">Built for Industry</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlights.map((item) => (
              <div key={item.title} className="bg-white border border-slate-200 rounded p-6">
                <div className="w-9 h-9 rounded bg-teal-600 flex items-center justify-center mb-4 shrink-0">
                  {item.svg}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured CTA */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-2">Featured Product</p>
              <h2 className="text-2xl font-black mb-2">Akshar Lathe Machines</h2>
              <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
                Light Duty (AL), Medium Duty (MLM), and Heavy Duty (HLM) series — full technical specifications,
                accessories, and speciality options all in one place.
              </p>
            </div>
            <Link
              href="/categories/lathe-machines"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded text-sm transition-colors whitespace-nowrap"
            >
              View Lathe Specifications
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
