import Image from "next/image";

export default function ContactPage() {
  return (
    <>
      {/* ─── Hero Headline ─── */}
      <section className="relative px-6 lg:px-8 py-8 lg:py-12 overflow-hidden bg-surface-container-low lg:bg-transparent">
        <div className="lg:hidden absolute inset-0 industrial-grain pointer-events-none" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="lg:hidden inline-block bg-orange-600 text-white px-3 py-1 text-label-bold skew-x-[-10deg] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4">CONTACT THE SHOP</div>
          <div className="hidden lg:block absolute -top-10 -left-10 w-24 h-24 caution-stripes-45 -rotate-12 opacity-50 z-0" />
          <h1 className="text-headline-lg text-5xl md:text-7xl lg:text-9xl uppercase tracking-tighter relative z-10 drop-shadow-[4px_4px_0px_rgba(255,138,0,0.5)] italic lg:not-italic">
            SAY G&apos;DAY<span className="hidden lg:inline">.</span>
          </h1>
          <p className="lg:hidden text-headline-md text-secondary text-xl font-bold uppercase tracking-tight leading-tight border-l-4 border-secondary pl-4 mt-4">WE DON&apos;T BITE (UNLESS YOU&apos;RE ALUMINIUM)</p>
          <div className="hidden lg:inline-block bg-tertiary text-on-tertiary px-4 py-1 text-label-bold rotate-2 mt-4 border-2 border-black">WE DON&apos;T BITE (UNLESS YOU&apos;RE ALUMINIUM)</div>
        </div>
        <div className="lg:hidden absolute right-0 bottom-0 w-32 h-32 bg-tertiary blur-[60px] opacity-20" />
      </section>

      <div className="lg:hidden h-6 caution-tape w-full border-y-2 border-black" />

      {/* ─── Main Content Grid ─── */}
      <div className="px-6 lg:px-8 py-10 lg:pb-20 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ─── Contact Form ─── */}
          <div className="lg:col-span-7 bg-surface-container-high border-[3px] lg:border-[5px] border-zinc-700 lg:border-zinc-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 lg:p-12 relative industrial-grain overflow-hidden">
            <div className="absolute -top-0 right-0 lg:-top-4 lg:-right-4 bg-secondary-container text-on-surface px-3 lg:px-4 py-1 lg:py-2 text-label-bold border-[3px] border-black lg:rotate-3 z-20 font-mono text-[10px] lg:text-sm">
              <span className="hidden lg:inline">SERIAL NO: </span>WB-2024-C
            </div>
            <h3 className="lg:hidden text-headline-md text-white mb-6 border-b-2 border-zinc-800 pb-4 text-xl">SEND A SPECK</h3>
            <form className="space-y-6 lg:space-y-8 relative z-10">
              <div>
                <label className="block text-label-bold uppercase text-secondary mb-2 tracking-widest">What&apos;s your name, mate?</label>
                <input type="text" placeholder="John Citizen" className="w-full bg-surface-container-low border-2 lg:border-[3px] border-zinc-600 lg:border-outline-variant p-4 text-body-lg text-on-surface transition-colors placeholder:text-outline-variant" />
              </div>
              <div>
                <label className="block text-label-bold uppercase text-secondary mb-2 tracking-widest">Your Email</label>
                <input type="email" placeholder="tradie@email.com" className="w-full bg-surface-container-low border-2 lg:border-[3px] border-zinc-600 lg:border-outline-variant p-4 text-body-lg text-on-surface transition-colors placeholder:text-outline-variant" />
              </div>
              <div>
                <label className="block text-label-bold uppercase text-secondary mb-2 tracking-widest">
                  What&apos;s the damage?<span className="hidden lg:inline"> (Project description)</span>
                </label>
                <textarea rows={4} placeholder="Tell us about the custom fab job..." className="w-full bg-surface-container-low border-2 lg:border-[3px] border-zinc-600 lg:border-outline-variant p-4 text-body-lg text-on-surface transition-colors placeholder:text-outline-variant resize-y" />
              </div>
              <button type="submit" className="w-full lg:w-auto bg-secondary-container text-on-secondary-container text-headline-md px-8 lg:px-12 py-4 border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-4 uppercase italic lg:not-italic">
                <span className="lg:hidden">SEND IT THROUGH</span>
                <span className="hidden lg:inline">SEND IT</span>
                <span className="material-symbols-outlined font-bold">rocket_launch</span>
              </button>
            </form>
          </div>

          {/* ─── Sidebar Info ─── */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone */}
            <div className="bg-tertiary-container border-[3px] lg:border-[5px] border-tertiary shadow-[6px_6px_0px_0px_#00daf8] lg:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 lg:p-8 flex items-center gap-6 lg:flex-col lg:items-center lg:text-center relative overflow-hidden">
              <div className="lg:hidden caution-stripes-45 absolute top-0 left-0 w-full h-2" />
              <div className="bg-tertiary p-3 rounded-full flex items-center justify-center lg:bg-transparent lg:p-0">
                <span className="material-symbols-outlined text-zinc-950 lg:text-tertiary text-3xl lg:text-6xl">call</span>
              </div>
              <div>
                <h4 className="text-label-bold lg:text-headline-md text-tertiary uppercase text-lg lg:mb-2">CALL FOR A YARN</h4>
                <a href="tel:0412345678" className="text-headline-md lg:text-headline-lg text-white lg:text-on-tertiary-container text-2xl lg:text-3xl tracking-tighter hover:text-white transition-colors">0412 345 678</a>
                <p className="hidden lg:block mt-4 text-label-bold opacity-70">AVAILABLE 7AM - 5PM (AWST)</p>
              </div>
            </div>

            {/* Workshop / Map */}
            <div className="bg-zinc-900 lg:bg-surface-container border-[3px] lg:border-[5px] border-white lg:border-zinc-900 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] lg:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="material-symbols-outlined text-orange-500">location_on</span>
                  <h4 className="text-label-bold lg:text-headline-md text-white lg:text-secondary uppercase tracking-widest lg:tracking-normal">THE WORKSHOP</h4>
                </div>
                <p className="text-body-lg text-on-surface-variant">42 Industrial Way,<br />Wangara, Perth WA 6065</p>
              </div>
              <div className="w-full h-40 lg:h-64 bg-zinc-800 border-y-2 border-zinc-700 relative overflow-hidden">
                {/* Mobile map */}
                <Image src="/images/map-perth-mobile.jpg" alt="Perth industrial zone map" width={600} height={256} className="lg:hidden w-full h-full object-cover grayscale opacity-50 contrast-125" />
                {/* Desktop map */}
                <Image src="/images/map-perth-industrial.jpg" alt="Perth industrial zone aerial view" width={600} height={256} className="hidden lg:block w-full h-full object-cover opacity-60 group-hover:opacity-100" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-orange-500 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                </div>
              </div>
              <div className="p-4 lg:p-6 lg:bg-zinc-950 lg:border-t-[5px] lg:border-zinc-900">
                <button className="w-full border-2 border-zinc-400 text-zinc-400 py-2 text-label-bold uppercase text-xs hover:bg-zinc-100 hover:text-black transition-all">GET DIRECTIONS</button>
              </div>
            </div>

            {/* Hours — mobile only */}
            <div className="lg:hidden bg-surface-container border-2 border-zinc-800 p-6 flex flex-col gap-2">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-zinc-500 uppercase text-label-bold text-xs">MON - FRI</span>
                <span className="text-white text-label-bold">07:00 - 16:30</span>
              </div>
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-zinc-500 uppercase text-label-bold text-xs">SATURDAY</span>
                <span className="text-white text-label-bold">BY APPOINTMENT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 uppercase text-label-bold text-xs">SUNDAY</span>
                <span className="text-orange-500 text-label-bold italic">GONE FISHIN&apos;</span>
              </div>
            </div>

            {/* Desktop social */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <a href="#" className="bg-surface-container-low border-[3px] border-zinc-900 p-4 text-center hover:bg-zinc-800 transition-colors block">
                <span className="material-symbols-outlined text-orange-500">share</span>
                <p className="text-label-bold uppercase mt-2">Insta</p>
              </a>
              <a href="#" className="bg-surface-container-low border-[3px] border-zinc-900 p-4 text-center hover:bg-zinc-800 transition-colors block">
                <span className="material-symbols-outlined text-orange-500">handyman</span>
                <p className="text-label-bold uppercase mt-2">Projects</p>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Mobile: Testimonial Sticker ─── */}
      <section className="lg:hidden px-6 pb-16 overflow-hidden">
        <div className="max-w-xs mx-auto border-[4px] border-white p-4 text-center rotate-[-3deg] bg-zinc-950 shadow-[10px_10px_0px_0px_#ff8a00]">
          <div className="flex justify-center mb-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="material-symbols-outlined text-orange-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="text-label-bold text-white text-sm uppercase">&ldquo;FASTEST TIG IN THE WEST.&rdquo;</p>
          <p className="text-[10px] text-zinc-500 mt-1">- BAZZA FROM KWINANA</p>
        </div>
      </section>
    </>
  );
}
