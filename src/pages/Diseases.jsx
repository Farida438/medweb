import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Heart,
  Activity,
  AlertTriangle,
  Stethoscope,
  ScanHeart,
  Waves,
  Bone,
  Clock,
  Shield,
  Phone,
  ChevronRight,
  Droplets,
  Wind,
  Brain,
  Thermometer,
  Pill,
  Scale,
  Cigarette,
  Apple,
  Zap,
  Eye,
  Microscope,
} from 'lucide-react';
import './Diseases.css';

const DiseaseCard = ({ disease, index }) => {
  const { t } = useApp();
  return (
    <div className="disease-card card reveal" style={{ transitionDelay: `${index * 0.05}s` }}>
      <div className="disease-card-icon">
        {disease.icon}
      </div>
      <h3 className="disease-card-title">{disease.title}</h3>
      <p className="disease-card-desc">{disease.desc}</p>
      
      {disease.symptoms && disease.symptoms.length > 0 && (
        <div className="disease-symptoms">
          <div className="symptoms-title">
            <AlertTriangle size={16} />
            <span>{t('diseases.symptomsLabel')}</span>
          </div>
          <ul className="symptoms-list">
            {disease.symptoms.slice(0, 4).map((sym, i) => (
              <li key={i}>{sym}</li>
            ))}
          </ul>
        </div>
      )}
      
      {disease.riskFactors && (
        <div className="disease-risk">
          <div className="risk-title">
            <Shield size={16} />
            <span>{t('diseases.riskFactorsLabel')}</span>
          </div>
          <div className="risk-tags">
            {disease.riskFactors.slice(0, 3).map((risk, i) => (
              <span key={i} className="risk-tag">{risk}</span>
            ))}
          </div>
        </div>
      )}
      
      <Link to={`/diseases/${disease.slug || '#'}`} className="disease-link">
        {t('diseases.learnMore')} <ChevronRight size={16} />
      </Link>
    </div>
  );
};

const Diseases = () => {
  const { t } = useApp();
  useScrollReveal();

  // Get disease data from translations
  const diseaseList = t('diseases.diseaseList', { returnObjects: true }) || [];
  
  // Assign icons based on index (or you can map in translation)
  const icons = [
    <Heart size={36} strokeWidth={1.5} />,
    <ScanHeart size={36} strokeWidth={1.5} />,
    <Waves size={36} strokeWidth={1.5} />,
    <Bone size={36} strokeWidth={1.5} />,
    <Zap size={36} strokeWidth={1.5} />,
    <Droplets size={36} strokeWidth={1.5} />
  ];
  
  const diseasesWithIcons = diseaseList.map((d, idx) => ({
    ...d,
    icon: icons[idx % icons.length],
    slug: d.title.toLowerCase().replace(/ /g, '-').replace(/[\(\)]/g, '')
  }));

  const riskFactorsList = t('diseases.riskFactorsList', { returnObjects: true }) || [];
  const emergencyList = t('diseases.emergencyList', { returnObjects: true }) || [];
  const diagnosticMethods = t('diseases.diagnosticMethods', { returnObjects: true }) || [];

  return (
    <main className="diseases-page">
      {/* Hero Section */}
      <section className="diseases-hero">
        <div className="hero-bg-dark">
          <div className="hero-particles">
            {[...Array(25)].map((_, i) => (
              <span key={i} className="hero-particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${8 + Math.random() * 10}s`,
                width: `${3 + Math.random() * 6}px`,
                height: `${3 + Math.random() * 6}px`,
              }} />
            ))}
          </div>
        </div>
        
        <div className="container diseases-hero-inner">
          <div className="diseases-hero-content">
            <div className="hero-badge animate-fade-up">
              <Heart size={16} />
              {t('diseases.heroBadge')}
            </div>
            <h1 className="diseases-h1 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              {t('diseases.heroTitle')}
            </h1>
            <p className="diseases-subtitle animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {t('diseases.heroSubtitle')}
            </p>
            <div className="diseases-hero-actions animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <a href="tel:*3060" className="btn btn-emergency">
                <Phone size={18} />
                {t('diseases.emergencyBtn')}
              </a>
              <Link to="/contact" className="btn btn-outline-light">
                {t('diseases.consultBtn')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Warning Banner */}
      <div className="emergency-banner">
        <div className="container emergency-inner">
          <div className="emergency-icon">
            <AlertTriangle size={32} />
          </div>
          <div className="emergency-text">
            <h3>{t('diseases.emergencyTitle')}</h3>
            <p>{t('diseases.emergencyDesc')}</p>
          </div>
        </div>
      </div>

      {/* Main Disease Grid */}
      <section className="section diseases-grid-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag reveal">{t('diseases.title')}</span>
            <h2 className="section-title reveal delay-100">{t('diseases.subtitle')}</h2>
            <p className="section-desc reveal delay-200">
              {t('diseases.desc')}
            </p>
          </div>
          
          <div className="diseases-grid">
            {diseasesWithIcons.map((disease, idx) => (
              <DiseaseCard key={idx} disease={disease} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Risk Factors Section */}
      <section className="section risk-factors-section">
        <div className="container">
          <div className="risk-header">
            <div className="section-header text-center">
              <span className="section-tag reveal">{t('diseases.riskTag')}</span>
              <h2 className="section-title reveal delay-100">{t('diseases.riskTitle')}</h2>
              <p className="section-desc reveal delay-200">
                {t('diseases.riskDesc')}
              </p>
            </div>
          </div>
          
          <div className="risk-grid">
            {riskFactorsList.map((risk, idx) => (
              <div key={idx} className={`risk-card card reveal delay-${(idx % 3 + 1) * 100}`}>
                <div className="risk-card-icon">
                  {idx === 0 && <Cigarette size={24} />}
                  {idx === 1 && <Scale size={24} />}
                  {idx === 2 && <Apple size={24} />}
                  {idx === 3 && <Wind size={24} />}
                  {idx === 4 && <Brain size={24} />}
                  {idx === 5 && <Thermometer size={24} />}
                </div>
                <h3 className="risk-card-title">{risk.name}</h3>
                <p className="risk-card-desc">{risk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic Methods */}
      <section className="section diagnostic-section">
        <div className="container">
          <div className="diagnostic-grid">
            <div className="diagnostic-text reveal-left">
              <span className="section-tag">{t('diseases.diagnosticTag')}</span>
              <h2>{t('diseases.diagnosticTitle')}</h2>
              <p>{t('diseases.diagnosticDesc')}</p>
              <ul className="diagnostic-list">
                {diagnosticMethods.map((method, idx) => (
                  <li key={idx}>
                    {idx === 0 && <Microscope size={20} />}
                    {idx === 1 && <Eye size={20} />}
                    {idx === 2 && <Zap size={20} />}
                    {idx === 3 && <Heart size={20} />}
                    {method}
                  </li>
                ))}
              </ul>
            </div>
            <div className="diagnostic-image reveal-right">
              <div className="diagnostic-image-placeholder">
                <ScanHeart size={180} strokeWidth={1} />
                <p>{diagnosticMethods[0]}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner diseases-cta">
        <div className="container cta-inner">
          <div className="cta-text reveal-left">
            <h2>{t('diseases.ctaTitle')}</h2>
            <p>{t('diseases.ctaDesc')}</p>
          </div>
          <div className="cta-actions reveal-right">
            <Link to="/contact" className="btn btn-primary btn-large">
              {t('nav.appointment')}
            </Link>
            <a href="tel:0125993060" className="btn btn-outline-light">
              012 599 30 60
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Diseases;