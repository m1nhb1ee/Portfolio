import { BrowserRouter, Route, Routes } from 'react-router';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectPage } from './components/ProjectPage';

function PortfolioHome() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <section id="experience" className="section-shell background-section">
          <header className="section-heading">
            <p className="section-label">Background</p>
            <h2 className="section-title">Experience &amp; education</h2>
          </header>
          <div className="background-grid">
            <Experience />
            <Education />
          </div>
        </section>
        <section className="section-shell capabilities-section">
          <div className="capabilities-grid">
            <Skills />
            <Achievements />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}
