import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Community from './sections/Community';
import Promos from './sections/Promos';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Stack from './sections/Stack';
import Certifications from './sections/Certifications';
import Journey from './sections/Journey';
import GitHub from './sections/GitHub';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-4">
        <Hero />
        <Stats />
        <Community />
        <Promos />
        <Experience />
        <Projects />
        <Stack />
        <Certifications />
        <Journey />
        <GitHub />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
