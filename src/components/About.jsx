import { useState } from 'react';
import { EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export default function About() {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState('all');

  const visibleGroups =
    selectedSkillGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedSkillGroup);

  return (
    <section id="about-me" className="about-section">
      <div className="about-grid">
        {/* Sticky Left Column */}
        <div className="about-sticky">
          <div className="section-kicker">About Me</div>
          <h2 className="about-headline">{PROFILE.aboutHeadline}</h2>

          <div className="about-portrait-wrap">
            <img
              src="/images/profile-ignas.png"
              alt={PROFILE.fullName}
              className="about-portrait-img"
            />
            <div className="about-portrait-vignette" aria-hidden="true" />
            <span className="about-portrait-badge">ATMI // MECHATRONICS</span>
          </div>

          <div className="about-identity-card">
            <div>
              <div className="identity-name">{PROFILE.fullName}</div>
              <div className="identity-role">
                {PROFILE.roleSubtitle} · {PROFILE.institution}
              </div>
            </div>
          </div>

          <div className="quick-facts-row">
            <div className="quick-fact">
              <div className="spec-label">Age</div>
              <div className="spec-value">{PROFILE.age}</div>
            </div>
            <div className="quick-fact">
              <div className="spec-label">Location</div>
              <div className="spec-value">Tangerang, ID</div>
            </div>
            <div className="quick-fact">
              <div className="spec-label">Status</div>
              <div className="spec-value">Student</div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <p className="about-bio">
            <strong>{PROFILE.aboutBioPrimary}</strong> {PROFILE.aboutBioSecondary}
          </p>

          <div className="subsection-label">Organizational Experience</div>
          <div className="experience-list">
            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="experience-row">
                <div className="exp-date">{exp.period}</div>
                <div>
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-org">{exp.org}</div>
                  <p className="exp-desc">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="subsection-label">Technical Stack &amp; Capabilities</div>
          <div className="skills-filter-bar" role="tablist" aria-label="Filter skills">
            <button
              type="button"
              className={`skill-tab ${selectedSkillGroup === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedSkillGroup('all')}
            >
              All Domains
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`skill-tab ${selectedSkillGroup === group.id ? 'active' : ''}`}
                onClick={() => setSelectedSkillGroup(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="skills-rows">
            {visibleGroups.map((group) => (
              <div key={group.id} className="skill-row">
                <div className="skill-cat">{group.label}</div>
                <div className="skill-chips">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
