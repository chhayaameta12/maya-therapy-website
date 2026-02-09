import Fadein from "./Fadein";

export default function About() {
  return (
    <section className="py-16 md:py-24">
      <Fadein>
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

        <img
          src="/Dr.%20Maya%20Reynolds.png"
          alt="Dr. Maya Reynolds"
          className="rounded-2xl w-full"
        />

        <div>
          <h2 className="text-3xl mb-6 font-light">
Meet Dr. Maya Reynolds, PsyD
</h2>


         <p className="text-gray-600 mb-4">
I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults navigating anxiety, trauma, burnout, and the emotional impact of past experiences. Many of my clients are thoughtful, high-achieving individuals who appear “functional” on the outside while quietly struggling with stress, overthinking, or feeling emotionally on edge.
</p>

<p className="text-gray-600">
My approach is warm, collaborative, and grounded. I integrate evidence-based methods including CBT, EMDR, mindfulness, and body-oriented techniques to help clients feel more regulated, gain insight, and develop a stronger relationship with themselves over time.
</p>
 
        </div>

      </div>
      </Fadein>
    </section>
  );
}
