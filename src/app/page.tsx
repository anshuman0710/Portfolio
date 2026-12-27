import { MotionProvider } from "@/components/MotionProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageLoader } from "@/components/PageLoader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Snapshot } from "@/components/Snapshot";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Achievements } from "@/components/Achievements";
import { Skills } from "@/components/Skills";
import { Journey } from "@/components/Journey";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <PageLoader />
        <SmoothScroll />
        <Navbar />

        <main id="main-content" className="relative min-h-screen w-full bg-canvas text-ink">
          <Hero />
          <About />
          <Snapshot />
          <Projects />
          <Experience />
          <Education />
          <Achievements />
          <Skills />
          <Journey />
          <Footer />
        </main>
      </MotionProvider>
    </ThemeProvider>
  );
}
