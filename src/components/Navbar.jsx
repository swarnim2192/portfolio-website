import { useState, useEffect } from 'react';
import { track } from '../analytics';
import { RESUME_URL } from '../links';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'education', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;
      
      // Check if we're at the bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;
      
      // If at bottom, set contact as active
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.clientHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      const navbarHeight = 100;
      const targetPosition = section.offsetTop - navbarHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 px-6 py-4 backdrop-blur-[20px] border border-white/20 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] bg-slate-950/60">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="text-xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent hover:from-blue-100 hover:to-sky-300 transition-colors duration-300 outline-none focus:outline-none focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          Swarnim Khanal
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-2 rounded-full font-medium text-sm transition-colors duration-300 hover:text-white outline-none focus:outline-none focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2 ${
                  activeSection === link.id
                    ? 'bg-gradient-to-r from-sky-500/30 to-blue-600/30 text-white border border-sky-400/30'
                    : 'text-slate-300 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] hover:border hover:border-sky-400/30'
                } before:absolute before:inset-0 before:rounded-full before:bg-white/10 before:opacity-0 hover:before:opacity-100 before:transition-opacity`}
              >
                <span className="relative z-10">{link.label}</span>
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href={RESUME_URL}
              download
              onClick={() => track('resume_download', { location: 'navbar' })}
              className="px-4 py-2 rounded-full text-sm font-semibold bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2"
            >
              Resume
            </a>
          </li>
        </ul>
        <div className="md:hidden flex items-center gap-2">
          <a
            href={RESUME_URL}
            download
            onClick={() => track('resume_download', { location: 'navbar_mobile' })}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-400 text-slate-950"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="p-2 rounded-full text-slate-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen
                ? (<><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>)
                : (<><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>)}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <ul id="mobile-menu" className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`block px-4 py-2 rounded-xl text-sm font-medium ${
                  activeSection === link.id ? 'bg-sky-500/20 text-white' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
