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
import { BeyondCode } from "@/components/BeyondCode";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <PageLoader />
        <SmoothScroll />
        <Navbar />

      <main className="relative min-h-screen w-full bg-[#080808] text-[#EAE7E0]">
        {/* Editorial Hero with existing portrait & interactive 3D liquid-chrome sculpture */}
        <Hero />

        {/* 01 / The Person Behind The Code */}
        <About />

        {/* Engineering Snapshot - animated horizontal statistics */}
        <Snapshot />

        {/* 02 / Projects - CodeSync (flagship), Kairo, CineMind */}
        <Projects />

        {/* 03 / Professional Experience - FlyRank AI & Cybernauts Society */}
        <Experience />

        {/* 04 / The Academic Journey - NIT Jalandhar */}
        <Education />

        {/* 05 / Achievements */}
        <Achievements />

        {/* 06 / Technologies - Interactive 3D Ecosystem */}
        <Skills />

        {/* 07 / Still Becoming - Vertical Journey */}
        <Journey />

        {/* Editorial Interlude - Beyond Code */}
        <BeyondCode />

        {/* 08 / Contact - Contact & Closing */}
        <Footer />
      </main>
      </MotionProvider>
    </ThemeProvider>
  );
}
