"use client";

import Image from "next/image";
import Fadein from "./Fadein";

export default function Hero() {
  return (
    <section className="relative py-24 min-h-screen flex items-center">
      <Fadein>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl leading-tight mb-6 font-light">
              Anxiety & Trauma Therapy in Santa Monica, CA
            </h1>

            <p className="text-base md:text-lg mb-8 text-gray-600">
              Compassionate therapy for high-achieving adults navigating anxiety, burnout, and the impact of past experiences.
            </p>

            <a href="#services">
              <button className="px-8 py-3 rounded-full bg-[var(--primary)] text-white hover:opacity-90 transition">
  Book a Consultation
</button>

            </a>
          </div>

          <Image
            src="/philipp-hubert-mX_f_idW_Ms-unsplash.jpg"
            alt="Therapy office"
            width={800}
            height={600}
            className="rounded-2xl w-full h-auto"
          />

        </div>
      </Fadein>
    </section>
  );
}
