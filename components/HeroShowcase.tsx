"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { site, heroSlides, metrics } from "@/lib/site";

const wa = `https://wa.me/${site.whatsapp}`;

interface HeroShowcaseProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function HeroShowcase({ onSelectService }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5200);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = heroSlides[activeIndex];

  const handleQuoteSlide = () => {
    if (onSelectService) {
      onSelectService(currentSlide.serviceTarget);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Featured showcase"
      className="relative overflow-hidden paper-blueprint pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div key={currentSlide.id} className="animate-hero-reveal">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-plan/20 bg-paper-light px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-hivis" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-plan">
                {currentSlide.eyebrow} · {site.tagline}
              </span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-plan sm:text-6xl lg:text-7xl">
              {currentSlide.headlineTop}{" "}
              <span className="text-hivis">{currentSlide.headlineAccent}</span>{" "}
              <span className="block sm:inline">{currentSlide.headlineBottom}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-plan/85 sm:text-lg">
              {currentSlide.caption}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleQuoteSlide}
                className="inline-flex items-center gap-2.5 rounded-full bg-hivis px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-plan-deep shadow-xl shadow-hivis/25 transition hover:bg-hivis-light"
              >
                <span>Quote {currentSlide.serviceTarget}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-plan bg-transparent px-6 py-4 text-sm font-bold text-plan transition hover:bg-plan hover:text-paper"
              >
                <span>WhatsApp Desk</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-plan/15 pt-6">
              <div className="flex items-center gap-2.5">
                {heroSlides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.specLabel}`}
                      className={`group flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                        isActive
                          ? "bg-plan text-paper shadow-md"
                          : "border border-plan/20 bg-paper-light text-plan/75 hover:border-plan hover:text-plan"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-hivis" : "bg-plan/40"
                        }`}
                      />
                      <span>0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-plan/20 bg-paper-light text-plan transition hover:border-plan hover:bg-plan hover:text-paper"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-plan/20 bg-paper-light text-plan transition hover:border-plan hover:bg-plan hover:text-paper"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-plan/20 bg-paper-light text-plan transition hover:border-hivis hover:text-hivis"
                >
                  {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border-2 border-plan/20 bg-plan shadow-2xl">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden">
                {heroSlides.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isCurrent
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-105 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        priority={idx === 0}
                        className={`object-cover ${isCurrent ? "animate-ken-burns" : ""}`}
                      />
                    </div>
                  );
                })}
                <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-plan-deep/90 via-plan/25 to-transparent" />

                <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full border border-paper/25 bg-plan/90 px-3.5 py-1.5 font-mono text-[11px] font-bold text-paper backdrop-blur-md">
                  <span className="text-hivis">0{activeIndex + 1}</span>
                  <span className="text-paper/50">/</span>
                  <span>0{heroSlides.length}</span>
                </div>
              </div>

              <div
                key={`spec-${currentSlide.id}`}
                className="animate-hero-reveal relative z-20 -mt-24 mx-4 mb-4 rounded-2xl border border-paper/25 bg-plan/95 p-5 text-paper shadow-xl backdrop-blur-md sm:mx-5 sm:mb-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-hivis">
                    {currentSlide.specLabel}
                  </span>
                  <span className="rounded-full bg-hivis px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-plan-deep">
                    {site.phoneDisplay}
                  </span>
                </div>
                <p className="mt-2 font-display text-lg font-bold text-paper">
                  {currentSlide.specTitle}
                </p>
                <p className="mt-1 text-xs text-paper/80">
                  {currentSlide.specDetail}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {heroSlides.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative overflow-hidden rounded-2xl border-2 text-left transition ${
                      selected
                        ? "border-hivis bg-plan text-paper shadow-lg"
                        : "border-plan/15 bg-paper-light text-plan hover:border-plan/40"
                    }`}
                  >
                    <div className="relative h-16 w-full overflow-hidden">
                      <Image
                        src={slide.image}
                        alt={slide.specLabel}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-plan-deep/35" />
                    </div>
                    <div className="p-2.5">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-hivis">
                        0{idx + 1} · {slide.headlineAccent}
                      </div>
                      <div className="truncate text-xs font-bold">
                        {slide.specLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="arch-card rounded-2xl p-6">
              <div className="font-display text-3xl font-extrabold text-plan sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1.5 text-sm font-bold text-hivis-dark">
                {m.label}
              </div>
              <div className="mt-0.5 text-xs font-medium text-plan-muted">
                {m.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
