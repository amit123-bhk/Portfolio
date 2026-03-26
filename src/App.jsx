import { ThemeProvider } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Certificates from './components/sections/Certificates';
import Achievements from './components/sections/Achievements';
import Training from './components/sections/Training';
import Resume from './components/sections/Resume';
import Research from './components/sections/Research';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen font-body antialiased">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certificates />
          <Achievements />
          <Training />
          <Resume />
          <Research />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
