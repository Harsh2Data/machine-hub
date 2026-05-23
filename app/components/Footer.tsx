import Link from "next/link";

const productLinks = [
  { href: "/categories/lathe-machines", label: "Lathe Machines" },
  { href: "/categories/slotting-machines", label: "Slotting Machines" },
  { href: "/categories/band-saw-machines", label: "Band Saw Machines" },
  { href: "/categories/radial-drilling-machines", label: "Radial Drilling Machines" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-lg leading-none">A</span>
              </div>
              <div className="leading-tight">
                <span className="font-black text-xl tracking-widest text-white uppercase">Akshar</span>
                <p className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase -mt-0.5">
                  Machine Tools
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Precision-engineered lathe machines, slotting machines, band saws, and radial drilling
              machines built for durability and performance.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Our Products</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2 mb-6">
              <li><Link href="/" className="text-sm text-slate-400 hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link href="/categories" className="text-sm text-slate-400 hover:text-amber-400 transition-colors">All Products</Link></li>
              <li><Link href="/about" className="text-sm text-slate-400 hover:text-amber-400 transition-colors">About Akshar</Link></li>
            </ul>
            <div className="text-sm text-slate-400 space-y-1">
              <p className="font-medium text-slate-300">Enquiries</p>
              <p>Contact us for pricing, specifications, and delivery.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Akshar Machine Tools. All specifications subject to change without notice.
        </div>
      </div>
    </footer>
  );
}
