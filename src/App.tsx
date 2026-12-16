import { useEffect, useState, type ReactNode } from 'react';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import SampleEditVideos from './sections/SampleEditVideos';
import Stack from './sections/Stack';
import GitHub from './sections/GitHub';
import Footer from './sections/Footer';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import VideosPage from './pages/VideosPage';
import KnowMeMorePage from './pages/KnowMeMorePage';
import StackAndToolsPage from './pages/StackAndToolsPage';
import ProjectPage from './pages/ProjectPage';
import { projects } from './data';

const NAV_KEY = 'nav-open';

const pages: Record<string, () => ReactNode> = {
  '/experience': ExperiencePage,
  '/projects': ProjectsPage,
  '/videos': VideosPage,
  '/knowmemore': KnowMeMorePage,
  '/stackandtools': StackAndToolsPage,
};

function readNavOpen() {
  try {
    return localStorage.getItem(NAV_KEY) !== 'false';
  } catch {
    return true;
  }
}

export default function App() {
  const [navOpen, setNavOpen] = useState(readNavOpen);
  const path = window.location.pathname.replace(/\/$/, '');
  const slug = path.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = projects.find((p) => p.slug === slug);
  // An unknown /projects/<slug> falls back to the project list.
  const Page = slug ? ProjectsPage : pages[path];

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
        {project ? <ProjectPage project={project} /> : Page ? <Page /> : <main className="portfolio-frame space-y-14">
          <Hero />
          <Stats />
          <Experience />
          <Projects />
          <SampleEditVideos />
          <Stack />
          <GitHub />
        </main>}
        {!Page && <Footer />}
      </div>
    </div>
  );
}
