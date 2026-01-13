"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function ServicesHero() {
  return (
    <section className="relative pt-16 h-[50vh] min-h-[400px] w-full flex flex-col overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/hero-1-v2.png")',
        }}
      >
        <div className="absolute inset-0 bg-[#0b2677]/70" />
        <div className="absolute inset-0 bg-linear-to-b from-[#0b2677]/40 via-transparent to-[#0b2677]" />
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl">
            Comprehensive recruitment solutions tailored to your business needs,
            from executive search to manpower supply and beyond.
          </p>
        </div>
      </div>
    </section>
  );
}
