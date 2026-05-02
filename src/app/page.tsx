import Image from "next/image";

export default function HomePage() {
  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative min-h-[80vh] lg:min-h-[90vh] flex flex-col items-center justify-center pt-12 lg:pt-20 px-6 overflow-hidden industrial-grain">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 max-w-7xl">
          {/* Boss Image */}
          <div className="relative flex justify-center items-center lg:order-2">
            <div className="absolute inset-0 bg-secondary-container/10 blur-[120px] rounded-full scale-125" />

            {/* Mobile frame */}
            <div className="relative z-10 lg:hidden">
              <div className="absolute inset-0 bg-tertiary -rotate-3 border-4 border-black brutal-shadow" />
              <div className="relative border-4 border-black brutal-shadow bg-surface-container overflow-hidden">
                <Image
                  src="/images/hero-welder-mobile.jpg"
                  alt="Weld Boss — Perth's premier welder lifting his mask with sparks flying"
                  width={280}
                  height={340}
                  className="w-[280px] h-auto object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary-container rounded-full border-4 border-black flex items-center justify-center rotate-12 brutal-shadow">
                <span className="font-display font-bold text-[10px] text-on-secondary-fixed text-center uppercase p-1">
                  100%<br />PERTH<br />BUILT
                </span>
              </div>
            </div>

            {/* Desktop frame */}
            <div className="hidden lg:block relative z-10 border-[8px] border-white p-2 bg-surface brutal-shadow rotate-2 hover:rotate-0 transition-transform duration-500 scale-x-[-1]">
              <div className="relative bg-zinc-800 p-4 border-[4px] border-black">
                <Image
                  src="/images/hero-welder-desktop.jpg"
                  alt="Weld Boss — professional welder in leather jacket, confident smile"
                  width={400}
                  height={530}
                  className="w-full max-w-md mx-auto object-contain"
                  priority
                />
                <div className="absolute -top-6 -right-6 bg-tertiary text-on-tertiary font-black text-2xl px-6 py-2 border-[4px] border-black brutal-shadow -rotate-6 font-display scale-x-[-1]">
                  PERTH MADE
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 lg:order-1">
            <div className="hidden lg:flex bg-tertiary-container border-2 border-tertiary text-tertiary px-4 py-1 text-label-bold uppercase tracking-widest items-center gap-2 welding-arc">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              Perth&apos;s Premier Fabrication
            </div>

            <h1 className="lg:hidden text-headline-lg text-primary uppercase italic text-4xl">
              NO BULLSH*T<br />
              <span className="text-secondary-container">FABRICATION</span>
            </h1>

            <h1 className="hidden lg:block text-headline-lg text-white leading-none uppercase italic border-l-[12px] border-secondary-container pl-6 py-2 text-5xl xl:text-6xl">
              I TURN METAL<br />
              <span className="text-secondary">INTO MONEY.</span>
            </h1>

            <p className="text-body-lg text-on-surface-variant max-w-lg">
              Perth&apos;s most reliable weld-metal wizards. If it&apos;s steel, we&apos;ll make it indestructible.
            </p>

            <div className="pt-4 w-full lg:w-auto">
              <a
                href="/contact"
                className="w-full lg:w-auto bg-secondary-container text-on-secondary-fixed text-headline-md font-display font-black uppercase px-8 lg:px-12 py-5 lg:py-6 border-[3px] lg:border-[5px] border-black brutal-shadow-orange btn-press flex items-center justify-center gap-4 text-xl lg:text-2xl"
              >
                GET A QUOTE, LEGEND
                <span className="material-symbols-outlined text-3xl lg:text-4xl hidden lg:inline">trending_flat</span>
              </a>
            </div>

            {/* Desktop trust avatars */}
            <div className="hidden lg:flex items-center gap-4 pt-8">
              <div className="flex -space-x-4">
                {[
                  { src: "/images/avatar-welder.jpg", alt: "Rugged welder" },
                  { src: "/images/avatar-miner.jpg", alt: "Mining professional" },
                  { src: "/images/avatar-manager.jpg", alt: "Site manager" },
                ].map((avatar, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-surface overflow-hidden bg-surface-container-high">
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-label-bold text-on-surface uppercase italic">
                Trusted by FIFO legends and local legends alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Caution Tape Divider ─── */}
      <div className="h-8 lg:h-3 caution-divider border-y-4 lg:border-y-0 border-black my-0 lg:my-12" />

      {/* ─── Specialties Section ─── */}
      <section className="py-16 lg:py-24 px-6 bg-surface-container-low lg:skew-section relative industrial-grain">
        <div className="container mx-auto relative z-10 max-w-7xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 lg:mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="lg:hidden text-headline-md text-tertiary-fixed-dim uppercase italic mb-2">OUR SPECIALTIES</h2>
              <div className="lg:hidden h-1 w-24 bg-tertiary mb-6" />
              <h2 className="hidden lg:block text-headline-lg text-white uppercase italic leading-none mb-4">
                OUR<br /><span className="text-tertiary">SPECIALTIES</span>
              </h2>
              <div className="hidden lg:block w-32 h-2 bg-tertiary mb-6" />
              <p className="text-body-lg text-on-surface-variant uppercase">
                If it&apos;s metal, we can fix it, build it, or melt it. Guaranteed quality that would make your old man proud.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="font-black text-8xl text-outline-variant/20 tracking-tighter leading-none select-none font-display">FABRICATION</div>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-8 lg:hidden">
            <MobileServiceCard serial="#WB-001" icon="anchor" title="Marine Fabrication" description="Hull repairs, alloy railings, custom fittings — we weld for the sea. Salt-tough, survey-grade work that holds up where it matters most." linkText="View Marine Work" shadowColor="cyan" iconColor="text-tertiary" linkColor="text-tertiary" />
            <MobileServiceCard serial="#WB-002" icon="factory" title="Industrial" description="Plant shutdowns, structural steel, and heavy equipment repairs. We work alongside your maintenance crew and get the machines back online — fast." linkText="Get On Site" shadowColor="orange" iconColor="text-secondary-container" linkColor="text-secondary-container" />
            <MobileServiceCard serial="#WB-003" icon="fire_truck" title="On-Site Welding" description="We bring the heat to you. Fully equipped mobile rigs ready for site work anywhere in Perth." linkText="Call Out" shadowColor="orange" iconColor="text-secondary-container" linkColor="text-secondary-container" />
          </div>

          {/* Desktop cards */}
          <div className="hidden lg:grid grid-cols-3 gap-8">
            <DesktopServiceCard refCode="MA-001" icon="anchor" title="Marine Fabrication" description="Aluminium and steel. Repairs, refits, and new builds. From hull plating to custom fittings, our marine welds are built to survive saltwater and sea swell." linkText="VIEW MARINE WORK" accentColor="secondary" />
            <DesktopServiceCard refCode="IND-2024" icon="factory" title="Industrial" description="Structural steel, plant maintenance, and heavy equipment repair. We integrate with your shutdown crew and deliver — on spec, on time." linkText="GET A QUOTE" accentColor="tertiary" />
            <DesktopServiceCard refCode="OS-001" icon="local_shipping" title="On-Site Welding" description="We bring the heat to you. Mobile units fully equipped for immediate site remediation." linkText="CALL THE TRUCK" accentColor="white" />
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-16 lg:py-32 px-6 overflow-hidden">
        <div className="container mx-auto max-w-5xl relative">
          <div className="hidden lg:block absolute -top-20 left-1/2 -translate-x-1/2 opacity-10">
            <span className="material-symbols-outlined text-[300px]">bolt</span>
          </div>

          {/* Mobile CTA */}
          <div className="lg:hidden text-center bg-zinc-950 border-t-[8px] border-secondary-container px-6 py-12 -mx-6">
            <h2 className="text-headline-lg text-primary uppercase italic leading-none mb-4 text-3xl">
              READY TO GET <span className="text-tertiary">PROPERLY</span> WELDED?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">Stop messing around with DIY bodge jobs. Get the Boss on the case.</p>
            <a href="/contact" className="w-full block bg-tertiary text-on-tertiary text-headline-md font-display py-6 px-4 brutal-shadow border-[3px] border-black active:translate-y-1 active:shadow-none transition-all uppercase text-xl">
              SEND AN ENQUIRY
            </a>
            <div className="mt-12 flex flex-col items-center gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 border-2 border-primary flex items-center justify-center brutal-shadow">
                  <span className="material-symbols-outlined text-primary">social_leaderboard</span>
                </div>
                <div className="w-12 h-12 border-2 border-primary flex items-center justify-center brutal-shadow">
                  <span className="material-symbols-outlined text-primary">camera</span>
                </div>
              </div>
              <div className="font-display text-[10px] font-bold uppercase text-on-primary-container tracking-widest">EST. 2018 | PERTH, WA</div>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block relative z-10 border-[10px] border-secondary-container bg-surface p-12 brutal-shadow text-center">
            <h2 className="text-headline-lg text-white uppercase italic leading-none mb-8">Ready to get<br /><span className="text-secondary-container">Properly welded?</span></h2>
            <p className="text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto uppercase">Don&apos;t let a dodgy weld cost you time and money. Get RM Fabrication on the job today. No bullsh*t, just industrial grade results.</p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <a href="/contact" className="bg-secondary-container text-on-secondary-fixed text-headline-md font-display font-black uppercase px-12 py-6 border-[5px] border-black brutal-shadow-orange btn-press text-2xl">BOOK A CONSULT</a>
              <div className="flex items-center gap-2 text-label-bold text-white uppercase">
                <span className="material-symbols-outlined text-secondary">phone_in_talk</span>
                OR CALL 04XX XXX XXX
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MobileServiceCard({ serial, icon, title, description, linkText, shadowColor, iconColor, linkColor }: { serial: string; icon: string; title: string; description: string; linkText: string; shadowColor: "orange" | "cyan"; iconColor: string; linkColor: string }) {
  const shadow = shadowColor === "orange" ? "brutal-shadow-orange" : "brutal-shadow-cyan";
  return (
    <div className={`bg-surface-container-highest border-[3px] border-black ${shadow} p-6 flex flex-col gap-4 relative overflow-hidden`}>
      <div className="absolute top-2 right-2 font-display font-bold text-on-primary-container opacity-30 text-xs">{serial}</div>
      <span className={`material-symbols-outlined ${iconColor} text-5xl`}>{icon}</span>
      <h3 className="text-headline-md text-on-surface uppercase text-xl">{title}</h3>
      <p className="text-body-md text-on-surface-variant">{description}</p>
      <div className={`flex items-center gap-2 ${linkColor} text-label-bold uppercase mt-2`}>
        <span>{linkText}</span>
        <span className="material-symbols-outlined">arrow_forward</span>
      </div>
    </div>
  );
}

function DesktopServiceCard({ refCode, icon, title, description, linkText, accentColor }: { refCode: string; icon: string; title: string; description: string; linkText: string; accentColor: "secondary" | "tertiary" | "white" }) {
  const colorMap = {
    secondary: { icon: "text-secondary", link: "text-secondary", border: "hover:border-secondary" },
    tertiary: { icon: "text-tertiary", link: "text-tertiary", border: "hover:border-tertiary" },
    white: { icon: "text-white", link: "text-white", border: "hover:border-white" },
  };
  const colors = colorMap[accentColor];
  return (
    <div className={`group relative bg-surface border-[5px] border-outline-variant p-8 brutal-shadow hover:translate-y-[-8px] ${colors.border} transition-all flex flex-col h-full`}>
      <div className="absolute top-4 right-4 font-display text-on-surface-variant/30 font-bold text-lg">REF: {refCode}</div>
      <span className={`material-symbols-outlined text-6xl ${colors.icon} mb-6`} style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
      <h3 className="text-headline-md text-white uppercase mb-4">{title}</h3>
      <p className="text-on-surface-variant mb-8 flex-grow text-body-md">{description}</p>
      <a href="/services" className={`inline-flex items-center gap-2 ${colors.link} text-label-bold uppercase tracking-widest hover:gap-4 transition-all`}>
        {linkText} <span className="material-symbols-outlined">arrow_forward</span>
      </a>
    </div>
  );
}
