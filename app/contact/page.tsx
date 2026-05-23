import type { Metadata } from "next";
import Link from "next/link";
import { products } from "../lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Akshar Machine Tools for pricing, specifications, and delivery of lathe machines, slotting machines, band saws, and radial drilling machines.",
};

const WHATSAPP_NUMBER = "918624880679";
const WHATSAPP_DEFAULT_MSG = "Hello, I am interested in Akshar Machine Tools. Please share details on pricing and availability.";

function buildWhatsAppLink(msg: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

const enquiries = [
  {
    label: "Lathe Machines",
    slug: "lathe-machines",
    msg: "Hello, I am interested in Akshar Lathe Machines. Please share pricing and availability details.",
  },
  {
    label: "Slotting Machines",
    slug: "slotting-machines",
    msg: "Hello, I am interested in Akshar Slotting Machines. Please share pricing and availability details.",
  },
  {
    label: "Band Saw Machines",
    slug: "band-saw-machines",
    msg: "Hello, I am interested in Akshar Band Saw Machines. Please share pricing and availability details.",
  },
  {
    label: "Radial Drilling Machines",
    slug: "radial-drilling-machines",
    msg: "Hello, I am interested in Akshar Radial Drilling Machines. Please share pricing and availability details.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Contact Us</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black mb-3">Get in Touch</h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            Reach out to Akshar Machine Tools directly on WhatsApp for pricing, specifications, lead times, and technical queries.
          </p>
        </div>
      </section>

      {/* Main WhatsApp CTA */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Chat on WhatsApp</h2>
          <p className="text-slate-500 text-sm mb-2">+91 86248 80679</p>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Send us a message and we'll get back to you with pricing, availability, and technical details for any machine in our range.
          </p>
          <a
            href={buildWhatsAppLink(WHATSAPP_DEFAULT_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded text-base transition-colors shadow-md"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Start WhatsApp Chat
          </a>
        </div>
      </section>

      {/* Enquire by Product */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-slate-700 mb-2">Enquire about a specific product</h2>
          <p className="text-slate-400 text-sm mb-6">Tap a product to open WhatsApp with a pre-filled message.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {enquiries.map((item) => (
              <a
                key={item.slug}
                href={buildWhatsAppLink(item.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 p-4 bg-white border border-slate-200 rounded hover:border-green-400 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded bg-green-500 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800 group-hover:text-green-700">{item.label}</div>
                  <div className="text-xs text-slate-400">Tap to enquire</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Browse Products CTA */}
      <section className="py-10 bg-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-500 text-sm mb-4">Want to check specifications before enquiring?</p>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 px-7 py-3 border border-slate-300 hover:border-teal-500 text-slate-700 hover:text-teal-600 font-semibold rounded text-sm transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      </section>
    </>
  );
}
