import Fadein from "./Fadein"
export default function Services() {
  
  return (
    <section className="py-16 md:py-24 bg-gray-50" id="services">
<Fadein>
      <div className="max-w-6xl mx-auto px-4 text-center">

        <h2 className="text-3xl mb-12 font-light">
Therapy Services in Santa Monica
</h2>


        <div className="grid md:grid-cols-3 gap-10">

          <div className="p-8 bg-white rounded-xl">
            <h3 className="text-xl mb-4">Anxiety & Panic Therapy</h3>

<p className="text-gray-600">
Support for chronic worry, panic, and constant mental overwhelm using CBT, mindfulness, and body-based techniques.
</p>

          </div>

          <div className="p-8 bg-white rounded-xl">
            <h3 className="text-xl mb-4">Trauma & EMDR Therapy</h3>

<p className="text-gray-600">
Gentle, paced trauma work for adults healing from past experiences and learning to feel safer in their bodies and relationships.
</p>

          </div>

          <div className="p-8 bg-white rounded-xl">
            <h3 className="text-xl mb-4">Burnout & Perfectionism</h3>

<p className="text-gray-600">
Therapy for high-achieving professionals feeling exhausted, disconnected, or stuck in cycles of pressure and self-criticism.
</p>

          </div>

        </div>
      </div>
      </Fadein>
    </section>
  );
}
