import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  Compass,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";
import { site, divisions, processSteps, serviceNames } from "@/lib/site";
import Navbar from "@/components/Navbar";
import InteractiveWorkspace from "@/components/InteractiveWorkspace";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-paper text-plan">
      <Navbar />

      <main>
        <InteractiveWorkspace />

        <div className="overflow-hidden border-y border-plan/20 bg-plan py-4">
          <div className="flex w-max animate-marquee items-center gap-8">
            {[...serviceNames, ...serviceNames].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-paper">
                  {item}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-hivis" />
              </div>
            ))}
          </div>
        </div>

        <section id="divisions" className="relative bg-paper py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-hivis">
                Core Ecosystem
              </span>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-plan sm:text-5xl">
                Three specialized divisions. One unified standard.
              </h2>
              <p className="mt-4 text-base font-medium text-plan/80">
                Designed to eliminate contractor fragmentation—combining structural engineering, wholesale materials, and executive property & lifestyle services.
              </p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {divisions.map((div) => (
                <article
                  key={div.id}
                  className="arch-card group flex flex-col justify-between overflow-hidden rounded-3xl"
                >
                  <div>
                    <div className="relative h-60 w-full overflow-hidden">
                      <Image
                        src={div.image}
                        alt={div.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-plan-deep/75 via-transparent to-transparent" />
                      <span className="absolute left-5 top-5 rounded-full bg-plan px-3.5 py-1 font-mono text-xs font-bold text-paper shadow-md">
                        DIVISION {div.code}
                      </span>
                    </div>

                    <div className="p-7">
                      <h3 className="font-display text-2xl font-extrabold text-plan">
                        {div.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-hivis-dark">
                        {div.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-plan/80">
                        {div.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {div.services.map((s) => (
                          <span
                            key={s.id}
                            className="rounded-lg border border-plan/15 bg-paper px-2.5 py-1 text-xs font-semibold text-plan"
                          >
                            {s.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-plan/15 bg-paper-light/60 px-7 py-4">
                    <a
                      href="#catalog"
                      className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-plan transition group-hover:text-hivis"
                    >
                      <span>View Division Specs</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="border-t border-plan/20 bg-plan py-24 text-paper">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-center">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-hivis">
                  Seamless Delivery
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">
                  Built for speed, clarity, and longevity.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-paper/85">
                  Whether commissioning an architectural blueprint, ordering bulk cement and roofing iron, or booking a 5-star stay, our workflow stays direct and accountable.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-paper">
                  <span className="flex items-center gap-1.5">
                    <Compass className="h-4 w-4 text-hivis" /> Precision Plans
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-hivis" /> Verified Stock
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-hivis" /> Full Maintenance
                  </span>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                {processSteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-paper/20 bg-plan-deep/55 p-6 backdrop-blur-sm"
                  >
                    <span className="font-display text-3xl font-extrabold text-hivis">
                      {item.step}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-paper/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-paper/15 bg-plan-deep pt-16 pb-10 text-paper">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 border-b border-paper/15 pb-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hivis font-display text-base font-extrabold text-plan-deep">
                  SG
                </div>
                <div>
                  <span className="font-display text-xl font-extrabold tracking-tight text-paper">
                    {site.name}
                  </span>
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-hivis">
                    {site.tagline}
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/80">
                Architectural design, construction, electrical & solar energy, building materials, automotive restoration, real estate, heavy-duty truck charter, 5-star hospitality, and bespoke event styling.
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-hivis">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
                <li><a href="#divisions" className="hover:text-hivis">Core Divisions</a></li>
                <li><a href="#catalog" className="hover:text-hivis">Service Catalog</a></li>
                <li><a href="#process" className="hover:text-hivis">Execution Process</a></li>
                <li><a href="#contact" className="hover:text-hivis">Request a Quote</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-hivis">
                Direct Desk
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
                <li>
                  <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 hover:text-hivis">
                    <Phone className="h-3.5 w-3.5 text-hivis" />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-hivis">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-hivis">
                    Instagram: @sgwurld
                  </a>
                </li>
                <li>
                  <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-hivis">
                    Facebook: SG Wurld
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-paper/70 sm:flex-row">
            <p>© {new Date().getFullYear()} {site.name} ({site.tagline}). All rights reserved.</p>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-hivis">
              Plan It · Build It · Keep It Standing
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
