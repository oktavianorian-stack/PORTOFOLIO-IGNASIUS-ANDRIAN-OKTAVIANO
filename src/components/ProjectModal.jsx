import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            <img src={project.image} alt={project.title} className="modal-hero-img" />

            <div className="modal-body">
              <div className="modal-header">
                <div>
                  <div className="section-kicker" style={{ marginBottom: 4 }}>
                    PROJECT {project.index} · {project.category}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      lineHeight: 1.02,
                      color: 'var(--text-white)',
                    }}
                  >
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  onClick={onClose}
                  aria-label="Close case study"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-specs-grid">
                <div>
                  <div className="spec-label">Category</div>
                  <div className="spec-value">{project.category}</div>
                </div>
                <div>
                  <div className="spec-label">Year</div>
                  <div className="spec-value">{project.year}</div>
                </div>
                <div>
                  <div className="spec-label">Timeframe</div>
                  <div className="spec-value">{project.timeframe}</div>
                </div>
                <div>
                  <div className="spec-label">Primary Stack</div>
                  <div className="spec-value">{project.tools}</div>
                </div>
              </div>

              <div className="modal-blocks">
                <div className="modal-block">
                  <h4>01 // Problem Statement</h4>
                  <p>{project.problem}</p>
                </div>
                <div className="modal-block">
                  <h4>02 // Engineering Solution</h4>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="modal-block" style={{ marginBottom: 22 }}>
                <h4>03 // Implementation &amp; Scope</h4>
                <p>{project.details}</p>
                <div className="skill-chips" style={{ marginTop: 14 }}>
                  {project.specs.map((s) => (
                    <span key={s} className="skill-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" className="btn-ghost" onClick={onPrev}>
                  <ArrowLeft size={16} /> Previous
                </button>
                <button type="button" className="btn-cream" onClick={onNext}>
                  Next project <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
