import React from 'react';
import { useApp } from '../context/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import HeartAnimation from '../components/HeartAnimation';
import './PageStyles.css';

const servicesData = [
  { emoji: '❤️', key: 's1' },
  { emoji: '🔬', key: 's2' },
  { emoji: '⚡', key: 's3' },
  { emoji: '🧬', key: 's4' },
  { emoji: '🫀', key: 's5' },
  { emoji: '🦵', key: 's6' },
  { emoji: '🔵', key: 's7' },
  { emoji: '🔗', key: 's8' },
];

const Services = () => {
  const { t } = useApp();
  useScrollReveal();

  return (
    <main className="page">
      <div className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <span className="section-tag" style={{ color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.1)' }}>
            {t('services.title')}
          </span>
          <h1>{t('services.subtitle')}</h1>
          <p>{t('services.desc')}</p>
        </div>
        <div className="page-hero-anim">
          <HeartAnimation size={200} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="services-full-grid">
            {servicesData.map((svc, i) => (
              <div key={i} className={`service-full-card card reveal delay-${(i % 2 + 1) * 100}`}>
                <div className="svc-icon">{svc.emoji}</div>
                <div className="svc-body">
                  <h3>{t(`services.${svc.key}Title`)}</h3>
                  <p>{t(`services.${svc.key}Desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg2)', paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">Qeyd</span>
            <h2 className="section-title reveal delay-100">Müayinə Mərkəzlərimiz</h2>
          </div>
          <div className="clinics-grid">
            {[
              { name: 'Lux International Hospital', info: 'Tam kardio-cərrahiyyə xidməti', phone: '*3060', color: '#1565C0' },
              { name: 'Mərkəzi Klinika', info: 'Ürək-damar cərrahiyyəsi şöbəsi', phone: 'Lux vasitəsilə', color: '#00796B' },
              { name: 'Şirvan Diaqnostik Mərkəz', info: 'İcbari Tibbi Sığorta ilə', phone: 'Region xidmətləri', color: '#C62828' },
            ].map((c, i) => (
              <div key={i} className={`clinic-card card reveal delay-${(i+1)*100}`} style={{ borderTop: `3px solid ${c.color}` }}>
                <span className="clinic-type" style={{ color: c.color }}>{c.info}</span>
                <h3>{c.name}</h3>
                <p className="clinic-phone">{c.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;