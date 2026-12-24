import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'disciplines', label: 'Disciplines' },
  { id: 'work', label: 'Work' },
  { id: 'about-me', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('top');
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('UTC+7');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = ['top', 'disciplines', 'work', 'about-me', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 220;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a href="#top" className="floating-logo" aria-label="Back to top">
        <img src="/images/ign-logo.png" alt="IGN Logo" className="logo-img" />
        <span className="logo-tag">IGNAS // MECHATRONICS</span>
      </a>

      <nav className="floating-nav" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-pill-link ${activeSection === item.id ? 'active' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="floating-badge" aria-label="Location and local time">
        <span className="badge-dot" />
        <span>Tangerang · {timeStr || 'UTC+7'} WIB</span>
      </div>
    </>
  );
}
