import Fadein from "./Fadein";

export default function FAQ() {
  return (
    <section className="py-24">
      <Fadein>
      <div className="max-w-4xl mx-auto px-4">

        <h2 className="text-3xl mb-10 text-center font-light">
          Frequently Asked Questions
        </h2>

        <div className="space-y-8">

          <div>
            <h4 className="font-medium mb-2">Do you offer in-person and online therapy?</h4>
            <p className="text-gray-600">
              Yes. I offer in-person sessions from my Santa Monica office as well as secure telehealth for clients located in California.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-2">What issues do you specialize in?</h4>
            <p className="text-gray-600">
              I specialize in anxiety, panic, trauma, burnout, and perfectionism, particularly with high-achieving adults who feel emotionally overwhelmed or disconnected.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-2">What is your therapeutic approach?</h4>
            <p className="text-gray-600">
              My approach is collaborative and grounded, integrating CBT, EMDR, mindfulness, and body-based techniques to support both emotional and physical regulation.
            </p>
          </div>

        </div>
      </div>
      </Fadein>
    </section>
  );
}
