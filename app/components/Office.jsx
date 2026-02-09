"use client";

import Image from "next/image";
import Fadein from "./Fadein";

export default function Office() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <Fadein>
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-3xl md:text-4xl text-center mb-6 font-light">
            Our Santa Monica Office
          </h2>

          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Dr. Maya Reynolds offers in-person therapy from a calm, private office in Santa Monica, California. 
            The space is designed to feel grounding and welcoming, with natural light and a comfortable environment 
            where clients can feel safe, supported, and at ease.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <Image
              src="/office1.jpeg"
              alt="Therapy office interior"
              width={400}
              height={300}
              className="rounded-xl"
            />

            <Image
              src="/office2.jpeg"
              alt="Counseling room"
              width={400}
              height={300}
              className="rounded-xl"
            />

            
          </div>

          <p className="text-center text-sm text-gray-500 mt-10">
            123th Street 45 W, Santa Monica, CA 90401 • In-person & Telehealth available across California
          </p>

        </div>
      </Fadein>
    </section>
  );
}
