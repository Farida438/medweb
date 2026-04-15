import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

import {
  FaHeart,
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaGlobe
} from 'react-icons/fa';

import './Navbar.css';

const Navbar = () => {
  const { t, theme, lang, toggleTheme, toggleLang } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/services', label: t('nav.services') },
    { to: '/diseases', label: t('nav.diseases') },
    { to: '/stories', label: t('nav.stories') },
    { to: '/faq', label: t('nav.faq') },,
  ];

  return (
    <nav
      ref={navRef}
      className={`navbar ${scrolled ? 'scrolled' : ''} ${
        menuOpen ? 'menu-open' : ''
      }`}
    >
      <div className="container navbar-inner">

        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <div className="brand-icon animate-heartbeat">
            <FaHeart size={20} />
          </div>

          <div className="brand-text">
            <span className="brand-name">Dr. Beyrək</span>
            <span className="brand-sub">Abbaszadə</span>
          </div>
        </Link>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`nav-link ${
                  location.pathname === link.to ? 'active' : ''
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li className="nav-cta-mobile">
            <Link to="/contact" className="btn btn-primary">
              {t('nav.appointment')}
            </Link>
          </li>
        </ul>

        {/* Actions */}
        <div className="navbar-actions">

          {/* Language */}
          <button className="icon-btn" onClick={toggleLang} title="Language">
            <FaGlobe size={17} />
            <span className="lang-label">{lang.toUpperCase()}</span>
          </button>

          {/* Theme */}
          <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'light' ? (
              <FaMoon size={17} />
            ) : (
              <FaSun size={17} />
            )}
          </button>

          {/* CTA */}
          <Link to="/contact" className="btn btn-primary nav-cta-desk">
            {t('nav.appointment')}
          </Link>

          {/* Hamburger */}
          <button
            className="icon-btn hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>

        </div>
      </div>

      {menuOpen && (
        <div
          className="nav-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;