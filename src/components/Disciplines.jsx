import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../data/portfolioData';

export default function Disciplines({ onSelectDiscipline }) {
  const [activeId, setActiveId] = useState(DISCIPLINES[0].id);

  const handleCardClick = (discipline) => {
    setActiveId(discipline.id);
    if (onSelectDiscipline) {
      onSelectDiscipline(discipline.targetProjectIndex);
    }
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="disciplines" className="disciplines-section">
      <div className="section-header-row">
        <div>
          <div className="section-kicker">Core Engineering Domains</div>
          <h2 className="section-heading">Systems Built to Perform</h2>
        </div>
        <p className="section-subcopy">
          Hover or select a discipline to inspect live telemetry and jump directly to featured
          industrial projects.
        </p>
      </div>

      <div className="disciplines-accordion">
        {DISCIPLINES.map((item) => {
          const isActive = activeId === item.id;
          return (
            <article
              key={item.id}
              className={`discipline-card ${isActive ? 'active' : ''}`}
              onMouseEnter={() => setActiveId(item.id)}
              onClick={() => handleCardClick(item)}
            >
              <img src={item.image} alt={item.title} className="discipline-bg" loading="lazy" />
              <div className="discipline-overlay" />

              <div className="discipline-top">
                <span className="discipline-num">/{item.num}</span>
                <span className="discipline-telemetry">{item.telemetry}</span>
              </div>

              <div className="discipline-bottom">
                <h3 className="discipline-title">{item.title}</h3>
                <p className="discipline-desc">{item.description}</p>
                <div className="discipline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="discipline-tag">
                      {tag}
                    </span>
                  ))}
                  <span className="discipline-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    View work <ArrowUpRight size={12} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
