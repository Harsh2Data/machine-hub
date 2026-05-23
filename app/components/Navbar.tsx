import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded bg-teal-600 flex items-center justify-center shrink-0">
              <span className="text-white font-black text-sm leading-none">A</span>
            </div>
            <div className="leading-tight">
              <span className="font-black text-sm tracking-[0.2em] text-white uppercase">AKSHAR</span>
              <p className="text-[9px] text-teal-400 font-semibold tracking-widest uppercase -mt-0.5">Machine Tools</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 font-medium hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-5 py-2 bg-green-600 text-white text-sm font-semibold rounded hover:bg-green-500 transition-colors"
            >
              Get a Quote
            </Link>
          </nav>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
