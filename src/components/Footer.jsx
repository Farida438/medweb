import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  FaHeart,
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaArrowUp
} from 'react-icons/fa';

import HeartAnimation from './HeartAnimation';
import './Footer.css';

const Footer = () => {
  const { t } = useApp();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      {/* Wave */}
      <div className="footer-wave">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="var(--bg2)"
          />
        </svg>
      </div>

      {/* Body */}
      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">

            {/* Brand */}
            <div className="footer-brand-col">
              <Link to="/" className="footer-logo">
                <div className="footer-icon">
                  <FaHeart size={22} />
                </div>

                <div>
                  <div className="footer-brand-name">
                    Dr. Beyrək Abbaszadə
                  </div>
                  <div className="footer-brand-sub">
                    Ürək-Damar Cərrahı
                  </div>
                </div>
              </Link>

              <p className="footer-tagline">
                {t('footer.tagline')}
              </p>

              <div className="footer-socials">
                <a
                  href="https://instagram.com/dr.beyrek"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="https://facebook.com/61550082035111"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <FaFacebookF size={18} />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="footer-col">
              <h4 className="footer-col-title">Naviqasiya</h4>

              <ul className="footer-links">
                {[
                  { to: '/', label: t('nav.home') },
                  { to: '/about', label: t('nav.about') },
                  { to: '/services', label: t('nav.services') },
                  { to: '/diseases', label: t('nav.diseases') },
                  { to: '/stories', label: t('nav.stories') },
                  { to: '/faq', label: t('nav.faq') },
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="footer-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4 className="footer-col-title">Əlaqə</h4>

              <ul className="footer-contact-list">
                <li>
                  <FaPhone size={15} />
                  <span>*3060 | 012 599 30 60</span>
                </li>

                <li>
                  <FaPhone size={15} />
                  <span>050 800 30 60</span>
                </li>

                <li>
                  <FaEnvelope size={15} />
                  <span>info@luxhospital.az</span>
                </li>

                <li>
                  <FaMapMarkerAlt size={15} />
                  <span>146A Faiq Yusifov küç., Bakı</span>
                </li>
              </ul>
            </div>

            {/* Animation */}
            <div className="footer-col footer-anim-col">
              <HeartAnimation size={160} />
              <p className="footer-quote">
                "Hər bir həyat bizim üçün dəyərlidir."
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} Dr. Beyrək Abbaszadə. {t('footer.rights')}.
          </p>
          <p>{t('footer.designed')}</p>
        </div>
      </div>

      {/* Scroll Top */}
      <button
        className="scroll-top"
        onClick={scrollTop}
        title="Back to top"
      >
        <FaArrowUp size={18} />
      </button>
    </footer>
  );
};

export default Footer;