import { AIAssistant } from "./components/AIAssistant";
import { About } from "./components/About";
import { BackgroundGrid } from "./components/BackgroundGrid";
import { Blog } from "./components/Blog";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function App() {
  return (
    <>
      <BackgroundGrid />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Blog />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
