import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import HeartAnimation from '../components/HeartAnimation';
import { Phone, Calendar, ChevronDown, Award, Globe, Heart, Microscope, CheckCircle, Star, ArrowRight, Shield, Activity, Zap, Users } from 'lucide-react';
import './Home.css';

const StatItem = ({ value, label }) => {
  const countRef = useCountUp(value);
  return (
    <div className="stat-item reveal">
      <div ref={countRef} className="stat-value">0+</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const Home = () => {
  const { t } = useApp();
  useScrollReveal();

  const services = [
    { icon: <Heart size={28} />, key: 's1' },
    { icon: <Activity size={28} />, key: 's2' },
    { icon: <Zap size={28} />, key: 's3' },
    { icon: <Microscope size={28} />, key: 's4' },
    { icon: <Shield size={28} />, key: 's5' },
    { icon: <Users size={28} />, key: 's6' },
  ];

  const testimonials = [
    { text: "Xaricdə əməliyyatdan imtina etdilər. Dr. Beyrək bizi qurtardı. İki ay sonra həyatımıza qayıtdıq.", author: "Pasiyent ailəsi", stars: 5 },
    { text: "82 yaşında bypass keçirdim. 6 gün sonra evə getdim. Çox sağ olun, həkimim.", author: "Hüseynqulu baba", stars: 5 },
    { text: "4 damar bypass – klinik prosedur çox peşəkar aparıldı. Bütün göstəricilər normal.", author: "Biləsuvar pasiyenti", stars: 5 },
    { text: "32 yaşında ASD ilə gəldim. 5 gün sonra evə yazıldım. Gözəl komanda!", author: "Gənc pasiyent", stars: 5 },
  ];

  return (
    <main className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <span key={i} className="hero-particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 6}s`,
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
              }} />
            ))}
          </div>
        </div>

        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-badge animate-fade-up">
              <Activity size={14} />
              {t('hero.badge')}
            </div>
            <h1 className="hero-h1 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              {t('hero.h1')}
            </h1>
            <p className="hero-subtitle animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {t('hero.subtitle')}
            </p>
            <p className="hero-desc animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {t('hero.desc')}
            </p>

            <div className="hero-actions animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/contact" className="btn btn-primary">
                <Calendar size={17} />
                {t('hero.cta1')}
              </Link>
              <Link to="/services" className="btn btn-outline">
                {t('hero.cta2')}
              </Link>
              <a href="tel:*3060" className="btn btn-teal">
                <Phone size={17} />
                {t('hero.cta3')}
              </a>
            </div>
          </div>

          <div className="hero-visual animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="hero-anim-wrapper">
              <HeartAnimation size={320} />
              <div className="hero-card card-stat-1">
                <CheckCircle size={16} className="check-icon" />
                <span>150+ Uğurlu Əməliyyat</span>
              </div>
              <div className="hero-card card-stat-2">
                <Award size={16} className="award-icon" />
                <span>AÜDCC Üzvü</span>
              </div>
              <div className="hero-card card-stat-3">
                <Globe size={16} className="globe-icon" />
                <span>Beynəlxalq Cərrah</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats">
          <div className="container">
            <div className="stats-row">
              <StatItem value={150} label={t('hero.stat1')} />
              <div className="stat-divider" />
              <StatItem value={3} label={t('hero.stat2')} />
              <div className="stat-divider" />
              <div className="stat-item reveal">
                <div className="stat-value stat-text">İLK</div>
                <div className="stat-label">{t('hero.stat3')}</div>
              </div>
              <div className="stat-divider" />
              <div className="stat-item reveal">
                <div className="stat-value stat-text">100%</div>
                <div className="stat-label">{t('hero.stat4')}</div>
              </div>
            </div>
          </div>
        </div>

        <a href="#about-section" className="hero-scroll">
          <span>{t('hero.scroll')}</span>
          <ChevronDown size={18} className="scroll-bounce" />
        </a>
      </section>

      {/* About intro */}
      <section id="about-section" className="section about-intro">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-img reveal-left">
              <div className="about-img-frame">
                <div className="about-img-placeholder">
                  <HeartAnimation size={220} />
                  <div className="about-badge">
                    <Award size={20} />
                    <div>
                      <strong>21 Fevral 2024</strong>
                      <span>Şirvanda İlk Açıq Ürək</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-intro-text reveal-right">
              <span className="section-tag">{t('about.subtitle')}</span>
              <h2 className="section-title">{t('about.title')}</h2>
              <p className="about-p">{t('about.desc1')}</p>
              <p className="about-p">{t('about.desc2')}</p>
              <blockquote className="about-quote">
                <span className="quote-mark">"</span>
                {t('about.quote')}
              </blockquote>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: 24 }}>
                {t('nav.about')} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="section usp-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">Niyə Dr. Beyrək?</span>
            <h2 className="section-title reveal delay-100">Fərqimiz Nədir</h2>
          </div>
          <div className="usp-grid">
            {[
              { icon: '🏆', title: 'Azərbaycanda İlk', desc: 'Şirvan bölgəsinin tibb tarixinə ilk açıq ürək əməliyyatını yazan cərrah.' },
              { icon: '🌐', title: 'Beynəlxalq Sertifikat', desc: 'AÜDCC üzvü. Bakı Ürək Günləri konqreslərinin iştirakçısı.' },
              { icon: '❤️', title: 'Mürəkkəb Hallar', desc: 'Xaricdə imtina edilmiş çətin klinik vəziyyətlərdə müvəffəqiyyətli müdaxilə.' },
              { icon: '🔬', title: 'Minimal İnvaziv', desc: 'Endoskopik qapaq əməliyyatları – daha az risk, tez sağalma.' },
            ].map((item, i) => (
              <div key={i} className={`usp-card card reveal delay-${(i+1)*100}`}>
                <span className="usp-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section services-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">{t('services.title')}</span>
            <h2 className="section-title reveal delay-100">{t('services.subtitle')}</h2>
            <p className="section-desc reveal delay-200">{t('services.desc')}</p>
          </div>
          <div className="services-grid">
            {services.map((svc, i) => (
              <div key={i} className={`service-card card reveal delay-${(i % 3 + 1) * 100}`}>
                <div className="service-icon-wrap">{svc.icon}</div>
                <h3>{t(`services.${svc.key}Title`)}</h3>
                <p>{t(`services.${svc.key}Desc`)}</p>
                <Link to="/services" className="service-link">
                  {t('services.learnMore')} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }} className="reveal">
            <Link to="/services" className="btn btn-primary">
              Bütün Xidmətlər <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">Pasiyent Rəyləri</span>
            <h2 className="section-title reveal delay-100">Onların Sözləri</h2>
          </div>
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div className="cta-text reveal-left">
            <h2>Sağlamlığınız üçün addım atmağı sabaha saxlamayın</h2>
            <p>Hər gün 09:00 – 18:00 arasında konsultasiya mümkündür.</p>
          </div>
          <div className="cta-actions reveal-right">
            <Link to="/contact" className="btn btn-primary">
              <Calendar size={17} /> Randevu Al
            </Link>
            <a href="tel:0125993060" className="btn btn-outline cta-outline">
              <Phone size={17} /> 012 599 30 60
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

const TestimonialsCarousel = ({ testimonials }) => {
  const [active, setActive] = React.useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive(p => (p + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, [testimonials.length]);

  return (
    <div className="testimonials-carousel">
      <div className="testimonials-track" style={{ transform: `translateX(-${active * 100}%)` }}>
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-slide">
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(t.stars)].map((_, j) => <Star key={j} size={16} fill="#D4A843" color="#D4A843" />)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <Heart size={18} fill="var(--blue)" color="var(--blue)" />
                </div>
                <span>{t.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="carousel-dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`carousel-dot ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;