import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, Bot, Cog, Cpu, Eye, RotateCcw, Zap } from 'lucide-react';
import { PROFILE, TECH_STICKERS } from '../data/portfolioData';
import GlassLensCursor from './GlassLensCursor';

const ICON_MAP = {
  Cpu,
  Bot,
  Cog,
  Activity,
  Eye,
  Zap,
};

function HeroScene({ isClone = false }) {
  return (
    <>
      <img
        src="/images/hero-workbench.jpg"
        alt={isClone ? '' : 'Mechatronics engineering cutting mat workbench with calipers and PLC module'}
        className="hero-bg-image"
      />
      <div className="hero-vignette" />

      <div className="hero-center">
        <div className="hero-eyebrow">HEY, I&apos;M {PROFILE.shortName} · MECHATRONICS ENGINEER</div>
        {isClone ? (
          <div className="hero-title" aria-hidden="true">
            <span className="hero-title-light">{PROFILE.headlineLight}</span>
            <span className="hero-title-heavy">{PROFILE.headlineHeavy}</span>
          </div>
        ) : (
          <h1 className="hero-title">
            <span className="hero-title-light">{PROFILE.headlineLight}</span>
            <span className="hero-title-heavy">{PROFILE.headlineHeavy}</span>
          </h1>
        )}
        <p className="hero-subtitle">{PROFILE.tagline}</p>

        <div className="hero-cta-row">
          <a href="#work" className="btn-cream">
            Explore projects <ArrowDownRight size={17} />
          </a>
          <a href="#about-me" className="btn-ghost">
            About &amp; Stack
          </a>
        </div>
      </div>
    </>
  );
}

export default function Hero() {
  const constraintsRef = useRef(null);
  const [resetKey, setResetKey] = useState(0);
  const [dragCount, setDragCount] = useState(0);

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setDragCount(0);
  };

  return (
    <section id="top" ref={constraintsRef} className="hero-section">
      <HeroScene />

      <GlassLensCursor containerRef={constraintsRef}>
        <div className="hero-clone-wrapper">
          <HeroScene isClone />
          <div className="hero-footer-strip" style={{ visibility: 'hidden' }} aria-hidden="true">
            <div>{PROFILE.fullName}</div>
          </div>
        </div>
      </GlassLensCursor>

      {/* Interactive Draggable Engineering Modules */}
      <div key={resetKey} className="stickers-layer">
        {TECH_STICKERS.map((sticker, idx) => {
          const IconComponent = ICON_MAP[sticker.icon] || Cpu;
          return (
            <motion.div
              key={sticker.id}
              className="tech-sticker"
              style={{
                top: sticker.initialPos.top,
                left: sticker.initialPos.left,
                right: sticker.initialPos.right,
              }}
              initial={{ opacity: 0, scale: 0.85, rotate: sticker.initialPos.rotate }}
              animate={{ opacity: 1, scale: 1, rotate: sticker.initialPos.rotate }}
              transition={{ delay: 0.15 + idx * 0.07, type: 'spring', stiffness: 220, damping: 18 }}
              drag
              dragConstraints={constraintsRef}
              dragElastic={0.18}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 45 }}
              whileDrag={{ scale: 1.09, rotate: 0, zIndex: 50 }}
              onDragEnd={() => setDragCount((c) => c + 1)}
            >
              <div className="sticker-icon-box">
                <IconComponent size={16} />
              </div>
              <div>
                <div className="sticker-code">{sticker.code}</div>
                <div className="sticker-sub">{sticker.sub}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Metadata Strip */}
      <div className="hero-footer-strip">
        <div>
          <strong>{PROFILE.fullName}</strong> — {PROFILE.roleSubtitle}
        </div>
        <div>{PROFILE.location} · {PROFILE.institution}</div>
        <div className="hero-footer-mono">
          <span>Drag the modules</span>
          {dragCount > 0 && (
            <button type="button" onClick={handleReset} className="reset-bench-btn">
              <RotateCcw size={11} style={{ display: 'inline', marginRight: 5 }} />
              Reset bench
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
