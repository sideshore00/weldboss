import Image from "next/image";

export default function ServicesPage() {
  return (
    <>
      {/* ─── Hero Section ─── */}
      <header className="relative pt-12 lg:pt-24 pb-8 lg:pb-16 px-6 lg:px-8 overflow-hidden bg-surface-container-lowest industrial-grain">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="lg:hidden absolute -left-10 top-0 w-24 h-1 caution-stripes skew-x-[-45deg]" />
          <div className="hidden lg:inline-block bg-secondary-container text-on-secondary-container px-4 py-1 mb-6 border-[3px] border-black text-label-bold uppercase font-display">Industrial Excellence</div>
          <h1 className="text-headline-lg uppercase mb-4 lg:mb-8 max-w-3xl leading-none text-3xl md:text-5xl lg:text-6xl">
            <span className="text-secondary lg:text-on-surface">WHAT WE DO</span>{" "}
            <span className="text-white lg:text-secondary block lg:inline">(BETTER THAN THE REST)</span>
          </h1>
          <p className="lg:hidden text-body-lg text-on-surface-variant max-w-xs border-l-4 border-tertiary pl-4 mb-6">No fragile welds here. We fuse metal like our reputation depends on it—because it does.</p>
          <div className="hidden lg:block h-4 w-full caution-stripes border-[3px] border-black mb-12" />
        </div>
      </header>

      {/* ─── Services Grid ─── */}
      <section className="py-10 lg:py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Mobile cards */}
        <div className="flex flex-col gap-8 lg:hidden">
          <MobileServiceDetail serial="SN: MIG-TIG-2024" icon="precision_manufacturing" title="MIG/TIG Welding" description="Precision arcs for clean, structural beads. Whether it's thin alloy or heavy plate, we lay down rows of stacks that look like artwork." badge="Structural Grade" />
          <MobileServiceDetail serial="SN: STICK-X-80" icon="electric_bolt" title="Stick Welding" description="Dirty metal? High wind? On-site chaos? Our stick welds penetrate deeper than a tax audit. Built for the roughest Perth conditions." />
          <MobileServiceDetail serial="SN: CUST-FAB-01" icon="architecture" title="Custom Fabrication" description="You dream it, we chop, grind, and fuse it. From custom trays to industrial frames, we build gear that'll outlast your grandkids." imageSrc="/images/custom-fab-action.jpg" />
          <MobileServiceDetail serial="SN: ON-SITE-SOS" icon="minor_crash" title="On-Site Service" description="Broken down in the middle of nowhere? We bring the arc to you. Fully equipped mobile rigs ready to deploy anywhere in WA." />
        </div>

        {/* Desktop bento grid */}
        <div className="hidden lg:grid grid-cols-12 gap-6">
          {/* MIG/TIG */}
          <div className="col-span-7 border-[3px] border-black bg-surface-container p-8 brutal-shadow relative group overflow-hidden">
            <div className="absolute top-4 right-4 text-xs font-mono text-outline">SERIAL: #001-PRECISION</div>
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className="material-symbols-outlined text-secondary text-5xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>precision_manufacturing</span>
                <h3 className="text-headline-md uppercase mb-4">MIG/TIG Welding</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md italic">&ldquo;Precision for when it actually needs to look good.&rdquo;</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["ALUMINIUM", "STAINLESS", "MILD STEEL"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-surface-bright border-[3px] border-black text-xs font-bold">{tag}</span>
                ))}
              </div>
            </div>
            <Image src="/images/tig-welding-beads.jpg" alt="TIG welding beads close-up" width={256} height={256} className="absolute -bottom-10 -right-10 w-64 h-64 object-cover opacity-10 group-hover:opacity-30 transition-opacity grayscale" />
          </div>

          {/* Stick */}
          <div className="col-span-5 border-[3px] border-black bg-surface-container-high p-8 brutal-shadow-orange relative">
            <div className="absolute top-4 right-4 text-xs font-mono text-outline">SERIAL: #002-HEAVY</div>
            <span className="material-symbols-outlined text-secondary text-5xl mb-6 block">hardware</span>
            <h3 className="text-headline-md uppercase mb-4">Stick Welding</h3>
            <p className="text-body-lg text-on-surface-variant">&ldquo;Old school, heavy-duty, just like your old man.&rdquo;</p>
            <div className="mt-12 bg-surface border-[3px] border-black p-4">
              <div className="text-xs uppercase text-secondary mb-2 font-display font-bold">Service Status:</div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-secondary animate-pulse rounded-full" />
                <div className="font-bold">UNSTOPPABLE</div>
              </div>
            </div>
          </div>

          {/* Custom Fab */}
          <div className="col-span-5 border-[3px] border-black bg-surface-container-low p-8 brutal-shadow relative">
            <div className="absolute top-4 right-4 text-xs font-mono text-outline">SERIAL: #003-DREAMS</div>
            <span className="material-symbols-outlined text-secondary text-5xl mb-6 block">draw</span>
            <h3 className="text-headline-md uppercase mb-4">Custom Fabrication</h3>
            <p className="text-body-lg text-on-surface-variant">&ldquo;You dream it, we&apos;ll melt it together.&rdquo;</p>
            <button className="mt-8 group flex items-center gap-4 text-secondary font-bold uppercase tracking-widest hover:translate-x-2 transition-transform text-label-bold">
              SEE THE MADNESS <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          {/* On-Site */}
          <div className="col-span-7 border-[3px] border-black bg-surface-bright p-8 brutal-shadow relative overflow-hidden">
            <div className="absolute top-4 right-4 text-xs font-mono text-on-primary-container">SERIAL: #004-MOBILE</div>
            <div className="grid grid-cols-2 gap-8 items-center">
              <div>
                <span className="material-symbols-outlined text-on-primary-container text-5xl mb-6 block">local_shipping</span>
                <h3 className="text-headline-md uppercase mb-4 text-on-primary-container">On-Site Service</h3>
                <p className="text-body-lg text-on-primary-container opacity-80">&ldquo;We&apos;ll come to you, even if you&apos;re out past Joondalup.&rdquo;</p>
              </div>
              <div className="border-[3px] border-black bg-surface p-4 -rotate-3 hover:rotate-0 transition-transform">
                <Image src="/images/welding-truck.jpg" alt="Mobile welding truck on Perth construction site" width={300} height={192} className="w-full h-48 object-cover grayscale brightness-75" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Boss Section ─── */}
      <section className="relative overflow-hidden">
        {/* Mobile */}
        <div className="lg:hidden mx-6 my-10 relative pt-12 pb-8 px-6 bg-secondary-container border-[5px] border-black hard-shadow">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-[5px] border-black bg-white overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Image src="/images/boss-caricature-seal.jpg" alt="The Weld Boss caricature" width={96} height={96} className="w-full h-full object-cover" />
          </div>
          <div className="text-center flex flex-col gap-4 pt-4">
            <h2 className="text-headline-md uppercase text-on-secondary-fixed leading-tight text-2xl">THE BOSS HAS THE<br />FINAL SAY</h2>
            <div className="caution-stripes h-2 w-full" />
            <p className="text-body-md font-bold text-on-secondary-fixed italic">&ldquo;If I wouldn&apos;t bet my life on the weld, it doesn&apos;t leave the shop floor. That&apos;s the RM Fabrication guarantee. No bullsh*t, just iron-clad results.&rdquo;</p>
            <div className="flex justify-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="material-symbols-outlined text-on-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block py-16 bg-secondary-container border-y-[3px] border-black relative">
          <div className="caution-stripes absolute top-0 left-0 w-full h-2" />
          <div className="caution-stripes absolute bottom-0 left-0 w-full h-2" />
          <div className="max-w-6xl mx-auto px-8 flex flex-row items-center gap-12 py-8">
            <div className="w-96 h-96 relative flex-shrink-0">
              <div className="absolute inset-0 bg-surface rounded-full rotate-6 border-[3px] border-black translate-x-4 translate-y-4" />
              <div className="relative bg-white border-[3px] border-black rounded-full p-4 overflow-hidden h-full flex items-center justify-center">
                <Image src="/images/boss-caricature.jpg" alt="The Weld Boss — comic book style caricature" width={384} height={384} className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="text-on-secondary-container">
              <h2 className="text-headline-lg uppercase mb-6 leading-none text-4xl xl:text-5xl">THE BOSS HAS<br />THE FINAL SAY.</h2>
              <p className="text-body-lg font-bold max-w-xl mb-8">If it&apos;s not structural, if it&apos;s not clean, and if it&apos;s not Perth-tough, it doesn&apos;t leave the shop. We don&apos;t cut corners; we weld &apos;em.</p>
              <div className="flex gap-4">
                <div className="p-4 bg-surface text-on-surface border-[3px] border-black brutal-shadow text-label-bold uppercase text-center">100%<br />PERTH MADE</div>
                <div className="p-4 bg-surface text-on-surface border-[3px] border-black brutal-shadow text-label-bold uppercase text-center">NO<br />BULLSH*T</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-10 lg:py-16 px-6 lg:px-8">
        <div className="lg:hidden flex flex-col gap-4">
          <a href="/contact" className="w-full py-6 bg-tertiary text-on-tertiary text-headline-md text-center uppercase border-[5px] border-black hard-shadow arc-glow btn-press text-xl font-display block">GET A QUOTE NOW</a>
          <a href="/services" className="w-full py-4 bg-surface-container text-primary text-label-bold text-center uppercase border-[3px] border-outline-variant hard-shadow btn-press block">SEE OUR WORK</a>
        </div>
        <div className="hidden lg:block max-w-3xl mx-auto bg-surface-container border-[3px] border-black p-12 brutal-shadow-orange relative industrial-grain text-center">
          <h2 className="text-headline-lg uppercase mb-8 text-4xl xl:text-5xl relative z-10">READY TO START<br />MELTING STUFF?</h2>
          <div className="flex flex-row gap-6 justify-center relative z-10">
            <a href="/contact" className="bg-secondary text-on-secondary-container px-10 py-5 border-[3px] border-black brutal-shadow hover:translate-y-2 hover:shadow-none transition-all text-headline-md uppercase arc-glow">GET A QUOTE NOW</a>
            <a href="tel:0899999999" className="bg-surface-bright text-on-surface px-10 py-5 border-[3px] border-black brutal-shadow hover:translate-y-2 hover:shadow-none transition-all text-headline-md uppercase">GIVE US A BELL</a>
          </div>
        </div>
      </section>
    </>
  );
}

function MobileServiceDetail({ serial, icon, title, description, badge, imageSrc }: { serial: string; icon: string; title: string; description: string; badge?: string; imageSrc?: string }) {
  return (
    <div className="relative bg-surface-container border-[4px] border-outline p-6 hard-shadow overflow-hidden">
      <div className="absolute inset-0 industrial-grain pointer-events-none opacity-20" />
      <div className="absolute top-0 right-0 bg-outline text-surface-container-lowest font-display font-bold px-3 py-1 uppercase text-[10px] tracking-widest">{serial}</div>
      <div className="flex flex-col gap-2 relative z-10">
        <span className="material-symbols-outlined text-tertiary text-4xl">{icon}</span>
        <h3 className="text-headline-md uppercase text-primary text-xl">{title}</h3>
        <p className="text-body-md text-on-surface-variant">{description}</p>
      </div>
      {badge && (
        <div className="mt-4 flex justify-end">
          <div className="bg-surface-variant border-2 border-outline-variant px-3 py-1 text-[12px] text-label-bold uppercase text-on-surface-variant">{badge}</div>
        </div>
      )}
      {imageSrc && (
        <Image src={imageSrc} alt="Custom fabrication welding" width={400} height={192} className="mt-4 w-full h-48 object-cover border-[3px] border-black grayscale contrast-125" />
      )}
    </div>
  );
}
