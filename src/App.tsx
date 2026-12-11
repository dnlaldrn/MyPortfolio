import { useEffect, useState } from 'react';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Stack from './sections/Stack';
import GitHub from './sections/GitHub';
import Socials from './sections/Socials';
import Journey from './sections/Journey';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const NAV_KEY = 'nav-open';

function readNavOpen() {
  try {
    return localStorage.getItem(NAV_KEY) !== 'false';
  } catch {
    return true;
  }
}

export default function App() {
  const [navOpen, setNavOpen] = useState(readNavOpen);

  useEffect(() => {
    try {
      localStorage.setItem(NAV_KEY, String(navOpen));
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }
  }, [navOpen]);

  return (
    <div className="min-h-screen lg:flex">
      <Nav open={navOpen} onToggle={() => setNavOpen((o) => !o)} />
      <div className="min-w-0 flex-1">
        <main className="mx-auto max-w-3xl space-y-14 px-4 pt-8 sm:px-8 lg:pt-10">
          <Hero />
          <Stats />
          <Experience />
          <Projects />
          <Stack />
          <GitHub />
          <Socials />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
