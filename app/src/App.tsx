import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Accomplishments from './sections/Accomplishments';
import Footer from './sections/Footer';
import Navigation from './sections/Navigation';

export default function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Accomplishments />
      <Footer />
    </>
  );
}
