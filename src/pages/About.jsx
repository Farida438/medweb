import React from 'react';
import { useApp } from '../context/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import HeartAnimation from '../components/HeartAnimation';
import { Award, Globe, BookOpen, Users, Star, CheckCircle } from 'lucide-react';
import './PageStyles.css';

const About = () => {
  const { t } = useApp();
  useScrollReveal();

  const specializations = ['spec1','spec2','spec3','spec4','spec5','spec6'];
  const achievements = [
    { icon: '🥇', title: t('about.ach1Title'), desc: t('about.ach1Desc') },
    { icon: '🏛️', title: t('about.ach2Title'), desc: t('about.ach2Desc') },
    { icon: '🎓', title: t('about.ach3Title'), desc: t('about.ach3Desc') },
    { icon: '🌍', title: t('about.ach4Title'), desc: t('about.ach4Desc') },
    { icon: '❤️', title: t('about.ach5Title'), desc: t('about.ach5Desc') },
    { icon: '📊', title: t('about.ach6Title'), desc: t('about.ach6Desc') },
  ];

  return (
    <main className="page">
      {/* Hero Banner */}
      <div className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <span className="section-tag" style={{ color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.1)' }}>
            {t('about.subtitle')}
          </span>
          <h1>{t('about.title')}</h1>
          <p>Ürək-Damar Cərrahı | Lux International Hospital · Mərkəzi Klinika · Şirvan Diaqnostik Mərkəz</p>
        </div>
        <div className="page-hero-anim">
          <HeartAnimation size={200} />
        </div>
      </div>

      {/* Bio */}
      <section className="section">
        <div className="container">
          <div className="about-bio-grid">
            <div className="reveal-left">
              <span className="section-tag">Bioqrafiya</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>Peşəkar Yolculuq</h2>
              <p className="body-text">{t('about.desc1')}</p>
              <p className="body-text" style={{ marginTop: 16 }}>{t('about.desc2')}</p>
              <div className="mentor-cards">
                {[
                  { icon: <BookOpen size={20} />, label: t('about.mentor'), value: t('about.mentorName') },
                  { icon: <Star size={20} />, label: t('about.society'), value: t('about.societyName') },
                  { icon: <Globe size={20} />, label: t('about.international'), value: t('about.intlName') },
                ].map((item, i) => (
                  <div key={i} className={`mentor-card reveal delay-${(i+1)*100}`}>
                    <div className="mentor-icon">{item.icon}</div>
                    <div>
                      <div className="mentor-label">{item.label}</div>
                      <div className="mentor-value">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-spec-col reveal-right">
              <div className="spec-card card">
                <h3><Users size={20} /> {t('about.specializations')}</h3>
                <ul className="spec-list">
                  {specializations.map((s, i) => (
                    <li key={i} className={`reveal delay-${(i+1)*100}`}>
                      <CheckCircle size={16} className="spec-check" />
                      {t(`about.${s}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section philosophy-section">
        <div className="container">
          <div className="philosophy-box reveal">
            <div className="phil-quote-icon">"</div>
            <blockquote className="phil-quote">
              Əsərinin üzərində imzası olmayan yeganə sənətkar müəllimdir.
            </blockquote>
            <cite>— M.K. Atatürk</cite>
            <div className="phil-divider" />
            <blockquote className="phil-quote phil-quote-dr">
              "{t('about.quote')}"
            </blockquote>
            <cite>— Dr. Beyrək Abbaszadə</cite>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">{t('about.achievements')}</span>
            <h2 className="section-title reveal delay-100">Nailiyyətlər</h2>
          </div>
          <div className="achievements-grid">
            {achievements.map((ach, i) => (
              <div key={i} className={`achievement-card card reveal delay-${(i % 3 + 1) * 100}`}>
                <span className="ach-icon">{ach.icon}</span>
                <h3>{ach.title}</h3>
                <p>{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinics */}
      <section className="section clinics-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">Klinkalar</span>
            <h2 className="section-title reveal delay-100">Fəaliyyət Göstərdiyi Müəssisələr</h2>
          </div>
          <div className="clinics-grid">
            {[
              { name: 'Lux International Hospital', address: '146A Faiq Yusifov küç., Bakı, AZ1052', phone: '012 599 30 60 | 050 800 30 60', type: 'Əsas Klinika', color: '#1565C0' },
              { name: 'Mərkəzi Klinika', address: 'Bakı – Ürək-damar cərrahiyyəsi şöbəsi', phone: 'Lux Hospital vasitəsilə', type: 'Bakı', color: '#00796B' },
              { name: 'Şirvan Diaqnostik Mərkəz', address: 'Şirvan – Regionlarda kardio-cərrahiyyə', phone: 'İcbari Tibbi Sığorta ilə', type: 'Şirvan', color: '#C62828' },
            ].map((clinic, i) => (
              <div key={i} className={`clinic-card card reveal delay-${(i+1)*100}`} style={{ borderTop: `3px solid ${clinic.color}` }}>
                <span className="clinic-type" style={{ color: clinic.color }}>{clinic.type}</span>
                <h3>{clinic.name}</h3>
                <p>{clinic.address}</p>
                <p className="clinic-phone">{clinic.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;