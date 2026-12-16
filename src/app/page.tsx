"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Film,
  Phone,
  ShieldCheck,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const MISSIONS = [
  {
    id: "property",
    icon: Building2,
    title: "Commercial & Luxury Property",
    desc: "High-altitude estates, developments, and Leeds commercial portfolios captured in crisp 4K RAW and high-res stills.",
    turnaround: "24–48h Delivery",
  },
  {
    id: "construction",
    icon: Compass,
    title: "Construction & Roof Surveys",
    desc: "Repeatable GPS-locked flight paths for monthly progress tracking, high-risk roof inspections, and stakeholder reports.",
    turnaround: "CAA Insured · RAMS Ready",
  },
  {
    id: "cinema",
    icon: Film,
    title: "Brand & Yorkshire Aerial Cinema",
    desc: "Sweeping sunrise and golden-hour sequences across Leeds, Harrogate, York, and the Yorkshire Dales for agencies and brands.",
    turnaround: "10-Bit ProRes / Log",
  },
];

export default function DroneYorkshireHome() {
  const { scrollYProgress } = useScroll();
  const [altitude, setAltitude] = useState(0);
  const [mission, setMission] = useState("Commercial & Luxury Property");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", postcode: "LS1" });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      setAltitude(Math.round(v * 120));
    });
  }, [scrollYProgress]);

  return (
    <div className="min-h-screen bg-[#0B1014] text-[#EEF2F5]">
      {/* Scroll-Linked Telemetry Altitude HUD */}
      <div className="fixed right-5 bottom-5 z-50 hidden rounded-2xl border border-[#F59E0B]/35 bg-[#0B1014]/90 px-4 py-3 font-mono text-xs backdrop-blur-md md:block">
        <span className="block text-[10px] text-[#38BDF8]">TELEMETRY · AGL</span>
        <span className="text-lg font-semibold text-[#F59E0B]">
          {String(altitude).padStart(3, "0")}m / 120m
        </span>
      </div>

      {/* Aviation Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1014]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight uppercase">
                Drone On Yorkshire
              </span>
              <span className="font-mono block text-[10px] tracking-[0.2em] text-[#38BDF8]">
                42 PARK PLACE · LEEDS LS1
              </span>
            </div>
          </a>

          <div className="flex items-center gap-5">
            <a
              href="tel:+447795652190"
              className="hidden font-mono text-xs text-white/75 hover:text-[#F59E0B] sm:block"
            >
              +44 7795 652190
            </a>
            <a
              href="#quote"
              className="rounded-full bg-[#F59E0B] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0B1014] transition hover:bg-[#fbbf24]"
            >
              Book Flight
            </a>
          </div>
        </div>
      </header>

      {/* Aerial Hero */}
      <section className="pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-1.5 font-mono text-xs text-[#38BDF8]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>CAA COMPLIANT · COMMERCIAL AERIAL MEDIA · YORKSHIRE</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="mt-6 max-w-4xl text-5xl leading-[1.0] font-bold tracking-tight sm:text-7xl"
          >
            Commercial aerial cinema from{" "}
            <span className="text-[#F59E0B]">400 feet</span> above Yorkshire.
          </motion.h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Operating from Suite 3, 42 Park Place in central Leeds. Precision 4K
            drone cinematography, property marketing, and insured commercial
            site surveys across Yorkshire and the North.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#quote"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0B1014] transition hover:bg-[#fbbf24]"
            >
              Request Flight Quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://instagram.com/droneonyorkshire"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-white transition hover:border-[#38BDF8]"
            >
              @droneonyorkshire
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: EASE }}
            className="relative mt-12 overflow-hidden rounded-3xl border border-white/15"
          >
            <img
              src="/images/drone-hero.jpg"
              alt="Aerial sunrise drone shot over Leeds and Yorkshire Dales"
              className="aspect-[21/9] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1014] via-transparent to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex items-center justify-between font-mono text-xs text-white/80">
              <span>53.7973° N, 1.5512° W · LEEDS LS1</span>
              <span className="text-[#F59E0B]">4K 60FPS · RAW STILLS</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Cards + Architectural Editorial */}
      <section className="border-y border-white/10 bg-[#10171D] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {MISSIONS.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.id}
                  className="rounded-3xl border border-white/10 bg-[#0B1014] p-8 transition hover:border-[#F59E0B]/50"
                >
                  <Icon className="h-6 w-6 text-[#F59E0B]" />
                  <h3 className="mt-5 text-2xl font-bold">{m.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {m.desc}
                  </p>
                  <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-[#38BDF8]">
                    {m.turnaround}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-white/10 lg:col-span-7">
              <img
                src="/images/drone-editorial.jpg"
                alt="Top-down architectural drone shot of British commercial estate"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="font-mono text-xs text-[#F59E0B]">
                AIRSPACE &amp; COMPLIANCE
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Flight planning, risk assessments, and crisp delivery handled.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Every commercial operation includes pre-flight airspace checks,
                full public liability cover, and colour-graded deliverables ready
                for web, board decks, and property portals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flight Quote Form */}
      <section id="quote" className="py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-3xl border border-[#F59E0B]/30 bg-[#10171D] p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs text-[#38BDF8]">
                  SUITE 3, 42 PARK PLACE, LEEDS LS1 2RY
                </span>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                  Request an Aerial Flight Quote
                </h2>
              </div>
              <a
                href="tel:+447795652190"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#F59E0B]"
              >
                <Phone className="h-4 w-4" /> +44 7795 652190
              </a>
            </div>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-[#38BDF8]/30 bg-[#0B1014] p-8 text-center">
                <Check className="mx-auto h-9 w-9 text-[#F59E0B]" />
                <h3 className="mt-4 text-2xl font-bold">
                  Flight Brief Logged, {form.name}.
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  We will check airspace for {form.postcode} and call you on{" "}
                  {form.phone}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-8 grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Your name / company"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#0B1014] px-4 py-3.5 text-sm text-white outline-none focus:border-[#F59E0B]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#0B1014] px-4 py-3.5 text-sm text-white outline-none focus:border-[#F59E0B]"
                />
                <select
                  value={mission}
                  onChange={(e) => setMission(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#0B1014] px-4 py-3.5 text-sm text-white outline-none focus:border-[#F59E0B]"
                >
                  <option>Commercial &amp; Luxury Property</option>
                  <option>Construction &amp; Roof Surveys</option>
                  <option>Brand &amp; Yorkshire Aerial Cinema</option>
                </select>
                <input
                  type="text"
                  placeholder="Site postcode (e.g. LS1)"
                  value={form.postcode}
                  onChange={(e) =>
                    setForm({ ...form, postcode: e.target.value })
                  }
                  className="rounded-xl border border-white/15 bg-[#0B1014] px-4 py-3.5 text-sm text-white outline-none focus:border-[#F59E0B]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#F59E0B] py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0B1014] transition hover:bg-[#fbbf24] sm:col-span-2"
                >
                  Check Airspace &amp; Get Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 font-mono text-xs text-white/45">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Drone On Yorkshire · Leeds, UK</p>
          <p>42 Park Place, Leeds LS1 2RY · @droneonyorkshire</p>
        </div>
      </footer>
    </div>
  );
}
