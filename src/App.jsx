import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Disciplines from './components/Disciplines';
import ProjectsCarousel from './components/ProjectsCarousel';
import ProjectModal from './components/ProjectModal';
import About from './components/About';
import Contact from './components/Contact';
import { PROJECTS } from './data/portfolioData';

export default function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
  };

  const handlePrevModal = () => {
    if (!selectedProject) return;
    const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIdx]);
    setActiveProjectIndex(prevIdx);
  };

  const handleNextModal = () => {
    if (!selectedProject) return;
    const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (currentIdx + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
    setActiveProjectIndex(nextIdx);
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Disciplines onSelectDiscipline={setActiveProjectIndex} />
        <ProjectsCarousel
          activeIndex={activeProjectIndex}
          setActiveIndex={setActiveProjectIndex}
          onOpenProject={handleOpenProject}
        />
        <About />
        <Contact />
      </main>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevModal}
        onNext={handleNextModal}
      />
    </div>
  );
}
