"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe, HeartHandshake } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CollaborationsSection() {
  return (
    <section
      id="collaborations"
      className="py-16 sm:py-24 bg-[#F7F7F7] w-full border-y border-[#E4E5E7]"
    >
      <div className="w-11/12 lg:w-9/12 max-w-6xl mx-auto space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-inter font-medium bg-[#E8F8F0] text-[#15803d] border border-[#1dbf73]/25">
              <HeartHandshake className="w-3.5 h-3.5 text-[#1dbf73]" />
              Live Collaborations
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1f2429] tracking-tight">
              Trusted by Real Organizations
            </h2>
            <p className="font-inter text-xs sm:text-sm text-[#6e797b] leading-relaxed">
              From civic foundations to fast-growing storefronts, teams rely on
              Labto AI to assist visitors automatically in real time.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-inter font-medium text-[#1f2429] hover:text-[#1dbf73] transition-colors shrink-0"
          >
            Partner with Labto AI
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured First NGO Collaboration Card: JaNaF */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-3xl border border-[#E4E5E7] p-6 sm:p-10 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Partner Identity & Story */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-[#F7F7F7] border border-[#E4E5E7] flex items-center justify-center p-2.5 shrink-0">
                  <Image
                    src="/collaborations/janaf-logo.webp"
                    alt="Jagroto Nagorik Foundation (JaNaF) Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-inter font-medium bg-[#1f2429] text-white">
                      First NGO Collaboration
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-inter font-medium bg-[#E8F8F0] text-[#15803d]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1dbf73] animate-pulse" />
                      Live in Production
                    </span>
                  </div>
                  <h3 className="font-inter text-lg sm:text-xl font-semibold text-[#1f2429] tracking-tight">
                    Jagroto Nagorik Foundation (JaNaF)
                  </h3>
                </div>
              </div>

              <p className="font-inter text-xs sm:text-sm text-[#62646A] leading-relaxed">
                Jagroto Nagorik Foundation is a civic education and youth
                leadership organization in Bangladesh. By integrating Labto AI
                across their platform, JaNaF provides visitors with instant,
                accurate answers about their initiatives, fellowships, and
                community outreach in English, Bengali, and Banglish.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Multilingual (EN / BN / Banglish)",
                  "Automated Web & SPA Knowledge Sync",
                  "1-Line Widget Embed",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-inter bg-[#F7F7F7] text-[#404145] border border-[#E4E5E7]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1dbf73] shrink-0" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Live Integration Snapshot & Link */}
            <div className="lg:col-span-5 bg-[#1f2429] text-white rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-inter text-white/80">
                  <Globe className="w-4 h-4 text-[#1dbf73]" />
                  <span>jagrotonagorik.org</span>
                </div>
                <span className="text-[11px] font-inter px-2 py-0.5 rounded bg-white/10 text-white/90">
                  NGO / Civic Portal
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-inter text-white/60 uppercase tracking-wider">
                  Indexed Initiatives
                </p>
                <div className="grid grid-cols-2 gap-2.5 text-xs font-inter">
                  {[
                    "Alokito Nagorik",
                    "Alokito Shikkha",
                    "Jagroto Desh",
                    "Youth Fellowship",
                  ].map((item) => (
                    <div
                      key={item}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white/90"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://www.jagrotonagorik.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1dbf73] hover:bg-[#19a463] text-white font-inter font-medium text-xs sm:text-sm transition-colors"
              >
                Visit JaNaF Live Site
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
