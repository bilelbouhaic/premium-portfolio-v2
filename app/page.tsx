import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import { Contact, Footer } from "./components/Contact";
import { MotionProvider } from "./components/motion";
import { LocaleProvider } from "./components/i18n";
import SkipLink from "./components/SkipLink";

export default function Home() {
  return (
    <LocaleProvider>
      <MotionProvider>
        <SkipLink />
        <Nav />
        <main id="main">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </MotionProvider>
    </LocaleProvider>
  );
}
