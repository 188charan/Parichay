import { Loader } from "@/components/chrome/Loader";
import { Altimeter } from "@/components/chrome/Altimeter";
import { Footer } from "@/components/chrome/Footer";
import { Hero } from "@/components/home/Hero";
import { Thesis } from "@/components/home/Thesis";
import { Optimize } from "@/components/home/Optimize";
import { Trail } from "@/components/home/Trail";
import { Production } from "@/components/home/Production";
import { Impact } from "@/components/home/Impact";
import { Evolution } from "@/components/home/Evolution";
import { Projects } from "@/components/home/Projects";
import { Craft } from "@/components/home/Craft";
import { Problems } from "@/components/home/Problems";
import { Principles } from "@/components/home/Principles";
import { About } from "@/components/home/About";
import { Macro } from "@/components/home/Macro";
import { Treks } from "@/components/home/Treks";
import { Contact } from "@/components/home/Contact";

/**
 * The homepage is an ascent. Fifteen "camps", each on its own colour of
 * the expedition palette, stacked as overlapping sheets — base camp (hero) to
 * the summit (contact).
 */
export default function Home() {
  return (
    <>
      <Loader />
      <Altimeter />
      <main id="main">
        <Hero />
        <Thesis />
        <Optimize />
        <Trail />
        <Production />
        <Impact />
        <Evolution />
        <Projects />
        <Craft />
        <Problems />
        <Principles />
        <About />
        <Macro />
        <Treks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
