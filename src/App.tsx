import { ScrollProgress } from "./components/ScrollProgress";
import { Nav } from "./components/Nav";
import { CrystalHero } from "./components/CrystalHero";
import { Footer } from "./components/Footer";
import { About } from "./sections/About";
import { Impact } from "./sections/Impact";
import { Experience } from "./sections/Experience";
import { Leadership } from "./sections/Leadership";
import { Work } from "./sections/Work";
import { Stack } from "./sections/Stack";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";

export function App() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main id="top">
        <CrystalHero />
        <About />
        <Impact />
        <Experience />
        <Leadership />
        <Work />
        <Stack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
