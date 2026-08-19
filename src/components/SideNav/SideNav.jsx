import { useState, useEffect } from 'react';
import './SideNav.css';

const navItems = [
  { label: 'Trang chủ', href: '#hero' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Kinh nghiệm', href: '#experience' },
  { label: 'Học vấn', href: '#education' },
  { label: 'Bài viết', href: '#blog' },
  { label: 'Chia sẻ', href: '#share' },
  { label: 'Liên hệ', href: '#contact' },
];

export default function SideNav() {
  const [activeSection, setActiveSection] = useState('#hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map(item => item.href.slice(1))
      .map(id => document.getElementById(id))
      .filter(Boolean);
    let hideMenuTimeout;

    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let currentSection = sections[0];

      sections.forEach((section) => {
        if (section.offsetTop <= marker) currentSection = section;
      });

      if (currentSection) setActiveSection(`#${currentSection.id}`);
    };

    const handleScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(hideMenuTimeout);
      hideMenuTimeout = window.setTimeout(() => setIsScrolling(false), 1000);
      updateActiveSection();
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(hideMenuTimeout);
    };
  }, []);

  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className={`sidenav-hamburger ${isMenuOpen ? 'sidenav-hamburger--open' : ''}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Sidebar navigation */}
      <nav className={`sidenav ${isMenuOpen ? 'sidenav--open' : ''} ${!isScrolling && !isMenuOpen ? 'sidenav--idle' : ''}`}>
        <ul className="sidenav__list">
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={`sidenav__link ${activeSection === href ? 'sidenav__link--active' : ''}`}
                onClick={handleLinkClick}
              >
                <span className="sidenav__dot" />
                <span className="sidenav__label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
