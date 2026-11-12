import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Community from './sections/Community';
import Promos from './sections/Promos';

export default function App() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-4">
        <Hero />
        <Stats />
        <Community />
        <Promos />
      </main>
    </>
  );
}
