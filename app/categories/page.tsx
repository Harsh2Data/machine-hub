import type { Metadata } from "next";
import Link from "next/link";
import { products } from "../lib/data";
import ProductImage from "../components/ProductImage";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Akshar Machine Tools product range — lathe machines, slotting machines, band saws, and radial drilling machines with full specifications.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Products</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black mb-3">All Products</h1>
          <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
            Precision machine tools across four product lines. Click any product to view full technical specifications, model comparisons, and accessories.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/categories/${product.slug}`}
                className="group bg-white rounded border border-slate-200 overflow-hidden hover:shadow-lg hover:border-teal-300 transition-all duration-200 flex flex-col md:flex-row"
              >
                {/* Product image */}
                <div className="relative shrink-0 w-full md:w-64 h-48 md:h-auto bg-slate-100">
                  <ProductImage src={product.image ?? ""} alt={product.name} icon={product.icon} />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm rounded px-2.5 py-1 text-xs font-semibold text-white">
                    {product.series.reduce((n, s) => n + s.models.length, 0)} models
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <h2 className="text-xl font-bold text-slate-900">{product.name}</h2>
                      <div className="flex flex-wrap gap-2">
                        {product.series.map((s) => (
                          <span key={s.id} className="text-xs font-medium px-2.5 py-1 rounded bg-slate-100 text-slate-600 border border-slate-200">
                            {s.subtitle ?? s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">{product.description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
                      {product.keyHighlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-slate-600">
                          <svg className="w-3.5 h-3.5 shrink-0 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-teal-600 font-semibold text-sm group-hover:text-teal-500">
                    View Full Specifications
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-slate-50 border-t border-slate-200 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-500 mb-4 text-sm">Need help choosing the right machine?</p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-7 py-3 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded text-sm transition-colors"
          >
            Contact Akshar
          </Link>
        </div>
      </section>
    </>
  );
}
