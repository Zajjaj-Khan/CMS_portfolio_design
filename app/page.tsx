import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[rgb(36,36,36)] text-white h-screen snap-mandatory snap-y overflow-scroll z-0">
    <Header/>
    <section id="hero" className="snap-start">
      <Hero />
    </section>
    <section id='about' className="snap-center">
      <About/>
    </section>
    <section id="experience" className="snap-center">
      <Experience/>
    </section>
    </div>
  );
}
