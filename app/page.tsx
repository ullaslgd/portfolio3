import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { FloatingNav } from "@/components/ui/floating-navbar";

export default function Home() {
  return (
    <main className="relative m-auto flex flex-col items-center justify-center overflow-hidden">
      <FloatingNav />
      <Header />
      <div className="mb-10 mt-10 flex w-[90%] max-w-5xl flex-col gap-6 lg:w-4/5">
        <About />
        <Skills />
        <Projects />
        <div className="grid gap-4 font-Poppins sm:grid-cols-2">
          <Certificates />
          <Contact />
        </div>
      </div>
      <Footer />
    </main>
  );
}
