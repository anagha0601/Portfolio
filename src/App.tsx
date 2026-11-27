import { ChatDock } from "./components/ChatDock";
import { Contact } from "./components/Contact";
import { Education, Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Writing } from "./components/Writing";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Writing />
      </main>
      <Contact />
      <ChatDock />
    </>
  );
}