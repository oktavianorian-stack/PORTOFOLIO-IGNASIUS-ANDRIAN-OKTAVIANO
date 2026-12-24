import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsCarousel({ activeIndex, setActiveIndex, onOpenProject }) {
  const [touchStartX, setTouchStartX] = useState(null);

  const total = PROJECTS.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="work" className="work-section">
      <div className="work-container">
        <div className="section-header-row">
          <div>
            <div className="section-kicker">Featured Engineering Work</div>
            <h2 className="section-heading">Selected Projects</h2>
          </div>
          <p className="section-subcopy">
            From robotic cells to industrial SCADA and energy audits — real-world automation
            engineered for reliability.
          </p>
        </div>

        <div
          className="carousel-stage"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX;
            if (delta > 50) prevSlide();
            if (delta < -50) nextSlide();
            setTouchStartX(null);
          }}
        >
          <div className="carousel-track">
            {PROJECTS.map((project, idx) => {
              const offset = getOffset(idx);
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              if (!isVisible) return null;

              const translateX = offset * 420;
              const translateZ = -Math.abs(offset) * 180;
              const rotateY = offset * -16;
              const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.84 : 0.7;
              const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.55 : 0.18;

              return (
                <motion.article
                  key={project.id}
                  className="project-slide"
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 26,
                  }}
                  onClick={() => {
                    if (isCenter) {
                      onOpenProject(project);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-slide-img"
                    loading="lazy"
                  />
                  <div className="project-slide-gradient" />

                  <div className="project-slide-top-meta">
                    <span className="project-pill">
                      {project.index} / 0{total} · {project.category}
                    </span>
                    <span className="project-pill">
                      {project.year} · {project.timeframe}
                    </span>
                  </div>

                  <div className="project-slide-title-wrap">
                    <h3 className="project-slide-title">{project.title}</h3>
                    <p className="project-slide-summary">{project.summary}</p>
                  </div>

                  <div className="project-glass-bar">
                    <span className="project-tools-text">{project.tools}</span>
                    <button
                      type="button"
                      className="btn-cream"
                      style={{ padding: '8px 16px', fontSize: '0.82rem', flexShrink: 0 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProject(project);
                      }}
                    >
                      View case study <ArrowUpRight size={15} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={prevSlide}
            aria-label="Previous project"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="carousel-counter">
            0{activeIndex + 1} / 0{total}
          </span>
          <button
            type="button"
            className="carousel-arrow"
            onClick={nextSlide}
            aria-label="Next project"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
