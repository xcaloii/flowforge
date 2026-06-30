import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { LogoStrip } from "./components/LogoStrip";
import { Stats } from "./components/Stats";
import { ProblemSolution } from "./components/ProblemSolution";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { WhyChoose } from "./components/WhyChoose";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { Blog } from "./components/Blog";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <div className="ff-bg" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Stats />
        <ProblemSolution />
        <Services />
        <Process />
        <WhyChoose />
        <Testimonials />
        <Pricing />
        <Blog />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
