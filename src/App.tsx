import { useEffect, useState } from 'react';
import { Project } from './types';

// Visual Components
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import HorizontalProjects from './components/HorizontalProjects';
import Marquee from './components/Marquee';
import ProcessTimeline from './components/ProcessTimeline';
import Testimonials from './components/Testimonials';
import BlogPreview from './components/BlogPreview';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetailsModal from './components/ProjectDetailsModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // 1. Section Intersection Observer for Active Navigation Highlighting
  useEffect(() => {
    if (isLoading) return;

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'timeline', 'testimonials', 'blog', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // triggers when section dominates the viewport center
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isLoading]);

  // Handle smooth scroll navigation mapping
  const handleNavigate = (sectionId: string) => {
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div
      id="root-portfolio-wrapper"
      className={`min-h-screen bg-[#080808] text-white selection:bg-[#7C5CFC]/30 selection:text-[#00D1FF] relative overflow-x-hidden ${
        isLoading ? 'h-screen overflow-hidden' : ''
      }`}
    >
      {/* 1. Interactive Custom Cursor (Desktops only) */}
      <CustomCursor />

      {/* 2. Cinematic Preloader Overlay */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <>
          {/* 3. Floating Sticky Navigation */}
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          {/* 4. Immersive Visual Sections */}
          <main id="portfolio-main-content">
            
            {/* Hero Entry Canvas */}
            <Hero
              onViewProjects={() => handleNavigate('projects')}
              onContactMe={() => handleNavigate('contact')}
            />

            {/* About Profile Narrative */}
            <About />

            {/* Skills Stack Matrix */}
            <Skills />

            {/* Kinetic Drag Horizontal Projects */}
            <HorizontalProjects onSelectProject={(project) => setSelectedProject(project)} />

            {/* Infinite Horizontal text ribbon */}
            <Marquee />

            {/* Vertical Scroll Trace Process Timeline */}
            <ProcessTimeline />

            {/* Verified Testimonials */}
            <Testimonials />

            {/* Technical Articles */}
            <BlogPreview />

            {/* Minimal Submissions */}
            <Contact />

          </main>

          {/* 5. Base Brand Footer */}
          <Footer />

          {/* 6. Comprehensive Project details full overlay modal */}
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </>
      )}
    </div>
  );
}
