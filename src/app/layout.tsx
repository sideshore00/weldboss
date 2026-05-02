import type { Metadata } from "next";
import "./globals.css";
import { MobileNav } from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "RM Fabrication | Perth's Heavy Metal Specialists",
  description:
    "Perth's most badass welding & custom fab. No job too small, no job too greasy. Heavy duty repair, custom fabrication, and on-site welding services.",
  keywords: [
    "welding",
    "Perth",
    "fabrication",
    "custom fab",
    "MIG",
    "TIG",
    "stick welding",
    "on-site welding",
    "industrial",
    "Bayswater",
    "WA",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800;900&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-background selection:bg-secondary-container selection:text-on-secondary-container">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

/* ─── Shared Navbar ─── */
function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-8 h-20 bg-zinc-950 border-b-[5px] border-zinc-900 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      <a href="/" className="flex items-center">
        <span className="text-3xl font-black italic text-zinc-100 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] font-display tracking-tighter uppercase">
          RM FABRICATION
        </span>
      </a>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-10">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/services">Services</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </nav>

      {/* Desktop CTA */}
      <a
        href="/contact"
        className="hidden md:block bg-secondary-container text-on-secondary-fixed font-display font-bold uppercase tracking-tighter px-6 py-2 border-[3px] border-black brutal-shadow hover:scale-105 active:translate-y-1 active:shadow-none transition-all text-sm"
      >
        GET A QUOTE
      </a>

      {/* Mobile menu */}
      <MobileNav />
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="font-display font-bold uppercase tracking-tighter text-zinc-400 hover:text-tertiary hover:bg-zinc-900 hover:scale-[1.02] transition-all active:translate-y-1 px-2 py-1"
    >
      {children}
    </a>
  );
}

/* ─── Shared Footer ─── */
function Footer() {
  return (
    <footer className="w-full py-12 px-10 flex flex-col md:flex-row justify-between items-center gap-6 bg-zinc-950 border-t-[8px] border-yellow-400 industrial-grain">
      <div className="flex flex-col gap-2 items-center md:items-start">
        <span className="text-xl font-black text-yellow-400 font-display uppercase italic">
          RM FABRICATION
        </span>
        <p className="font-display text-xs font-bold uppercase text-zinc-500 hidden md:block">
          Located in the heart of Perth&apos;s industrial jungle.
        </p>
        <p className="font-display text-xs font-bold uppercase text-zinc-500 hidden md:block">
          © {new Date().getFullYear()} RM FABRICATION | PERTH MADE | NO BULLSH*T
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
        <FooterLink href="/services">MIG/TIG</FooterLink>
        <FooterLink href="/services">Custom Fab</FooterLink>
        <FooterLink href="/contact">Contact</FooterLink>
        <FooterLink href="#">Privacy</FooterLink>
      </div>

      <div className="hidden md:flex gap-4">
        <a href="#" className="w-10 h-10 border-2 border-zinc-700 flex items-center justify-center hover:bg-zinc-900 transition-colors">
          <span className="material-symbols-outlined text-zinc-500">share</span>
        </a>
        <a href="mailto:info@rmfabrication.com.au" className="w-10 h-10 border-2 border-zinc-700 flex items-center justify-center hover:bg-zinc-900 transition-colors">
          <span className="material-symbols-outlined text-zinc-500">mail</span>
        </a>
      </div>

      <p className="md:hidden font-display text-[10px] font-bold uppercase text-secondary-container text-center">
        © {new Date().getFullYear()} RM FABRICATION | PERTH MADE | NO BULLSH*T
      </p>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="font-display text-xs font-bold uppercase text-zinc-500 hover:text-white underline underline-offset-4 transition-colors duration-200">
      {children}
    </a>
  );
}
