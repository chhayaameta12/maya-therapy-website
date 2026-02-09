import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Office from "./components/Office";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Office />
      <FAQ />
      <Footer />
    </main>
  );
}
