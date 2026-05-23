import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProductBySlug } from "../../lib/data";
import ProductImage from "../../components/ProductImage";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductDetailPage(props: PageProps<"/categories/[slug]">) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-slate-700 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-slate-700 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-slate-700">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <div>
              <p className="text-teal-600 text-xs font-semibold uppercase tracking-widest mb-2">
                Akshar Machine Tools
              </p>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">{product.name}</h1>
              <p className="text-slate-500 text-base font-semibold mb-4">{product.tagline}</p>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">{product.description}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {product.keyHighlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                    <svg className="w-4 h-4 shrink-0 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hero image */}
            <div className="relative rounded overflow-hidden border border-slate-200 shadow-sm aspect-[4/3] bg-slate-100">
              {product.image ? (
                <ProductImage src={product.image} alt={product.name} icon={product.icon} />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl opacity-10">{product.icon}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Series + Spec Tables */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {product.series.map((series, seriesIndex) => (
            <div key={series.id}>
              {/* Series header with image */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-8">
                <div>
                  <p className="text-teal-600 text-xs font-semibold uppercase tracking-widest mb-1">
                    {series.subtitle ?? `Series ${seriesIndex + 1}`}
                  </p>
                  <h2 className="text-2xl font-black text-slate-900 mb-3">{series.name}</h2>
                  {series.description && (
                    <p className="text-slate-600 text-sm leading-relaxed">{series.description}</p>
                  )}
                </div>

                {series.image && (
                  <div className="relative rounded overflow-hidden border border-slate-200 shadow-sm aspect-[16/9] bg-slate-100">
                    <ProductImage src={series.image} alt={series.name} icon={product.icon} />
                  </div>
                )}
              </div>

              {/* Spec table(s) */}
              {series.specSections.map((section) => (
                <div key={section.heading} className="mb-8">
                  <div className="overflow-x-auto rounded border border-slate-200 shadow-sm">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className={`${product.accentColor} text-white`}>
                          <th
                            colSpan={1 + series.models.length}
                            className="px-4 py-3 text-left font-bold uppercase tracking-wider text-xs"
                          >
                            {section.heading}
                          </th>
                        </tr>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="px-4 py-3 text-left font-semibold text-slate-700 w-1/3 min-w-[200px] text-xs uppercase tracking-wider">
                            Specification
                          </th>
                          {series.models.map((model) => (
                            <th key={model} className="px-4 py-3 text-center font-bold text-teal-700 whitespace-nowrap text-sm">
                              {model}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.rows.map((row, i) => (
                          <tr
                            key={row.specification}
                            className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
                          >
                            <td className="px-4 py-3 font-medium text-slate-700 text-sm">{row.specification}</td>
                            {row.values.map((val, vi) => (
                              <td key={vi} className="px-4 py-3 text-center text-slate-600 text-sm">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              {/* Accessories */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
                {series.standardAccessories.length > 0 && (
                  <div className="rounded border border-slate-200 bg-slate-50 p-5">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 mb-3">
                      Standard Accessories
                    </h4>
                    <ul className="space-y-1.5">
                      {series.standardAccessories.map((acc) => (
                        <li key={acc} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                          {acc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {series.extraAccessories && series.extraAccessories.length > 0 && (
                  <div className="rounded border border-slate-200 bg-white p-5">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 mb-3">
                      Extra Accessories
                    </h4>
                    <ul className="space-y-1.5">
                      {series.extraAccessories.map((acc) => (
                        <li key={acc} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                          {acc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {series.speciality && series.speciality.length > 0 && (
                  <div className="rounded border border-amber-200 bg-amber-50 p-5">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-amber-700 mb-3">
                      Speciality Options
                    </h4>
                    <ul className="space-y-1.5">
                      {series.speciality.map((sp) => (
                        <li key={sp} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                          {sp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {seriesIndex < product.series.length - 1 && (
                <div className="mt-16 border-t border-slate-200" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Quote CTA */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-black mb-1">Interested in {product.name}?</h3>
            <p className="text-slate-400 text-sm">Contact Akshar for pricing, availability, and delivery details.</p>
          </div>
          <Link
            href="/about"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded text-sm transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      </section>

      {/* Other products */}
      <section className="py-10 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-5">Other Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {products
              .filter((p) => p.slug !== product.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/categories/${p.slug}`}
                  className="group flex items-center gap-3 p-4 rounded border border-slate-200 bg-white hover:border-teal-300 hover:shadow-sm transition-all"
                >
                  <div className="relative shrink-0 w-16 h-16 rounded overflow-hidden border border-slate-100 bg-slate-100">
                    {p.image ? (
                      <ProductImage src={p.image} alt={p.name} icon={p.icon} />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-30">
                        {p.icon}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm text-slate-800">{p.name}</div>
                    <div className="text-xs text-slate-500 truncate">
                      {p.series.reduce((n, s) => n + s.models.length, 0)} models
                    </div>
                  </div>
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
