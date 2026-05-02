"use client";

import { useState } from "react";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Menu / Quote button */}
      <button
        onClick={() => setOpen(!open)}
        className="bg-secondary-container text-on-secondary-fixed font-display font-bold px-4 py-2 brutal-shadow border-2 border-black active:translate-y-1 active:shadow-none transition-all uppercase text-sm"
      >
        {open ? "CLOSE" : "MENU"}
      </button>

      {/* Fullscreen drawer */}
      {open && (
        <div className="fixed inset-0 top-20 z-40 bg-zinc-950/98 flex flex-col items-center justify-center gap-8 animate-fade-in">
          <MobileNavLink href="/" onClick={() => setOpen(false)}>
            Home
          </MobileNavLink>
          <MobileNavLink href="/services" onClick={() => setOpen(false)}>
            Services
          </MobileNavLink>
          <MobileNavLink href="/contact" onClick={() => setOpen(false)}>
            Contact
          </MobileNavLink>

          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-8 bg-secondary-container text-on-secondary-fixed font-display font-black uppercase px-10 py-5 border-[4px] border-black brutal-shadow text-xl active:translate-y-1 active:shadow-none transition-all"
          >
            GET A QUOTE
          </a>

          <div className="mt-12 font-display text-[10px] font-bold uppercase text-on-primary-container tracking-widest">
            EST. 2018 | PERTH, WA
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="font-display font-black text-4xl uppercase tracking-tighter text-zinc-300 hover:text-secondary-container transition-colors"
    >
      {children}
    </a>
  );
}
