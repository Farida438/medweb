import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Heart,
  Phone,
  Award,
  Users,
  ChevronRight,
  AlertTriangle,
  Clock,
  Zap,
  Droplet,
  Scissors,
  FileText,
  CheckCircle,
  Filter,
  Star,
  ArrowRight,
  Activity,
  Shield,
  MapPin,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import './Stories.css';

// ========================
// COMPLETE STORIES DATA (12 CLINICAL CASES)
// ========================
const STORIES_DATA = [
  {
    id: 1,
    age: "38 yaş",
    diagnosisShort: "Koronar Bypass • EF-30%",
    title: "Yüksək riskli 4-damar bypass",
    clinicalBrief: "Qeyri-stabil stenokardiya, əvvəlki infarkt, diabet, hipertoniya və piylənmə fonunda çoxdamar koronar xəstəlik.",
    clinicalPicture: "Qeyri-stabil stenokardiya, əvvəlki infarkt, diabet, hipertoniya və piylənmə fonunda çoxdamar koronar xəstəlik.",
    outcomeShort: "Tam arterial revaskulyarizasiya ilə CABG x4 icra olundu, pasiyent stabil vəziyyətdə evə yazıldı.",
    outcome: "Tam arterial revaskulyarizasiya ilə CABG x4 icra olundu, pasiyent stabil vəziyyətdə evə yazıldı.",
    tags: ["Koronar Bypass", "Yüksək Risk", "CABG x4"]
  },
  {
    id: 2,
    age: "67 yaş",
    diagnosisShort: "Abdominal Aorta Anevrizması",
    title: "65 mm tromblu anevrizma",
    clinicalBrief: "KT-də infrarenal seqmentdə 65 mm-ə çatan fuziform anevrizma, divarda tromb; qarında ağrı və şişkinlik.",
    clinicalPicture: "KT-də infrarenal seqmentdə 65 mm-ə çatan fuziform anevrizma, divarda tromb; qarında ağrı və şişkinlik.",
    outcomeShort: "Aorta-bifemoral bypass icra olundu. Kontrol müayinələrdə göstəricilər normal idi.",
    outcome: "Aorta-bifemoral bypass icra olundu. Kontrol müayinələrdə göstəricilər normal idi.",
    tags: ["Aorta Anevrizması", "Bypass"]
  },
  {
    id: 3,
    age: "32 yaş",
    diagnosisShort: "ASD • Pulmonar venoz anomaliya",
    title: "Sinus venosus ASD korreksiyası",
    clinicalBrief: "Tənginəfəslik, sağ boşluqların genişlənməsi, təzyiqin artması; low sinus venosus tipli ASD və parsial venoz anomaliya.",
    clinicalPicture: "Tənginəfəslik, sağ boşluqların genişlənməsi, təzyiqin artması; low sinus venosus tipli ASD və parsial venoz anomaliya.",
    outcomeShort: "Pulmonar venalar sol qulaqcığa yönləndirildi, defekt perikard yamaqla bağlandı; 5 gün sonra evə yazıldı.",
    outcome: "Pulmonar venalar sol qulaqcığa yönləndirildi, defekt perikard yamaqla bağlandı; 5 gün sonra evə yazıldı.",
    tags: ["Anadangəlmə Qüsurlar", "ASD", "Korreksiya"]
  },
  {
    id: 4,
    age: "63 yaş",
    diagnosisShort: "Kombinə əməliyyat • CABG x4",
    title: "Eyni seansda 3 müdaxilə",
    clinicalBrief: "LMCA 80–85% stenozu və çoxdamar xəstəlik fonunda əlavə olaraq böyrək karsinoması şübhəsi və böyük damar trombozu.",
    clinicalPicture: "LMCA 80–85% stenozu və çoxdamar xəstəlik fonunda əlavə olaraq böyrək karsinoması şübhəsi və böyük damar trombozu.",
    outcomeShort: "CABG x4 + total nefrektomiya + aşağı boş vena trombektomiyası icra olundu; stabil şəkildə evə yazıldı.",
    outcome: "CABG x4 + total nefrektomiya + aşağı boş vena trombektomiyası icra olundu; stabil şəkildə evə yazıldı.",
    tags: ["Kombinə Əməliyyatlar", "Yüksək Risk", "Trombektomiya"]
  },
  {
    id: 5,
    age: "82 yaş",
    diagnosisShort: "CABG x3",
    title: "Yaşlı pasiyentdə bypass",
    clinicalBrief: "82 yaşlı pasiyentdə aorta-koronar şuntlama x3 əməliyyatı icra olundu.",
    clinicalPicture: "82 yaşlı pasiyentdə aorta-koronar şuntlama x3 əməliyyatı icra olundu.",
    outcomeShort: "Göstəricilər normal, pasiyent uğurla evə yazıldı.",
    outcome: "Göstəricilər normal, pasiyent uğurla evə yazıldı.",
    tags: ["Yaşlı Pasiyent", "CABG x3", "Uğurlu"]
  },
  {
    id: 6,
    age: "80 yaş",
    diagnosisShort: "CABG x4",
    title: "80 yaşında 4-damar bypass",
    clinicalBrief: "80 yaşlı pasiyentdə aorta-koronar şuntlama x4 əməliyyatı icra olundu.",
    clinicalPicture: "80 yaşlı pasiyentdə aorta-koronar şuntlama x4 əməliyyatı icra olundu.",
    outcomeShort: "Göstəricilər normal, pasiyent stabil şəkildə evə yazıldı.",
    outcome: "Göstəricilər normal, pasiyent stabil şəkildə evə yazıldı.",
    tags: ["Yaşlı Pasiyent", "CABG x4", "Reabilitasiya"]
  },
  {
    id: 7,
    age: "Biləsuvar",
    diagnosisShort: "4-damar bypass",
    title: "Regiondan müraciət, uğurlu nəticə",
    clinicalBrief: "Biləsuvar rayonundan gələn pasiyentdə 4 damar aorta-koronar şuntlama planlandı.",
    clinicalPicture: "Biləsuvar rayonundan gələn pasiyentdə 4 damar aorta-koronar şuntlama planlandı.",
    outcomeShort: "Əməliyyat ağırlaşmasız tamamlandı, pasiyent sağlamlığına qovuşdu.",
    outcome: "Əməliyyat ağırlaşmasız tamamlandı, pasiyent sağlamlığına qovuşdu.",
    tags: ["Region", "CABG x4", "Uğurlu"]
  },
  {
    id: 8,
    age: "Yüksək Risk • Xaricdə imtina",
    diagnosisShort: "Xaricdə imtina edilmiş pasiyent",
    title: "Xaricdə imtina edilmiş pasiyent",
    clinicalBrief: "Yüksək risk və mürəkkəblik səbəbilə xarici klinikalarda əməliyyatdan imtina edilən ağır klinik vəziyyət.",
    clinicalPicture: "Yüksək risk və mürəkkəblik səbəbilə xarici klinikalarda əməliyyatdan imtina edilən ağır klinik vəziyyət.",
    outcomeShort: "Mürəkkəb cərrahi müdaxilədən sonra pasiyent tam stabil vəziyyətə gətirildi və sağalma prosesi tamamlandı.",
    outcome: "Mürəkkəb cərrahi müdaxilədən sonra pasiyent tam stabil vəziyyətə gətirildi və sağalma prosesi tamamlandı.",
    tags: ["Yüksək Risk", "İkinci rəy", "Etibar"]
  },
  {
    id: 9,
    age: "Kontrol • 2 il sonra",
    diagnosisShort: "2 il sonra kontrol müayinə",
    title: "2 il sonra kontrol müayinə",
    clinicalBrief: "Aorta-koronar şuntlama icra edilmiş pasiyent planlı kontrol müayinəyə müraciət etdi.",
    clinicalPicture: "Aorta-koronar şuntlama icra edilmiş pasiyent planlı kontrol müayinəyə müraciət etdi.",
    outcomeShort: "Bütün göstəricilər normal. Davamlı nəzarət və həyat tərzi tövsiyələri verildi.",
    outcome: "Bütün göstəricilər normal. Davamlı nəzarət və həyat tərzi tövsiyələri verildi.",
    tags: ["Kontrol", "Reabilitasiya", "Normal"]
  },
  {
    id: 10,
    age: "Şirvan • İcbari sığorta • İlk bypass",
    diagnosisShort: "Şirvanda icbari sığorta ilə ilk bypass",
    title: "Şirvanda icbari sığorta ilə ilk bypass",
    clinicalBrief: "Şirvan Diaqnostik Mərkəzdə icbari tibbi sığorta çərçivəsində bypass əməliyyatı icra olundu.",
    clinicalPicture: "Şirvan Diaqnostik Mərkəzdə icbari tibbi sığorta çərçivəsində bypass əməliyyatı icra olundu.",
    outcomeShort: "Müdaxilə uğurla tamamlandı, göstəricilər normal, pasiyent evə yazıldı.",
    outcome: "Müdaxilə uğurla tamamlandı, göstəricilər normal, pasiyent evə yazıldı.",
    tags: ["Şirvan", "İcbari sığorta", "Tarixi"]
  },
  {
    id: 11,
    age: "Açıq ürək • Ağır vəziyyət",
    diagnosisShort: "Ağır ürək problemi — uğurlu müdaxilə",
    title: "Ağır ürək problemi — uğurlu müdaxilə",
    clinicalBrief: "Pasiyent ağır ürək problemi ilə klinikaya müraciət etdi və təcili planlama tələb olundu.",
    clinicalPicture: "Pasiyent ağır ürək problemi ilə klinikaya müraciət etdi və təcili planlama tələb olundu.",
    outcomeShort: "Komanda işi ilə əməliyyat uğurla icra olundu, pasiyent sağlamlığına qovuşdu.",
    outcome: "Komanda işi ilə əməliyyat uğurla icra olundu, pasiyent sağlamlığına qovuşdu.",
    tags: ["Açıq Ürək", "Komanda", "Uğur"]
  },
  {
    id: 12,
    age: "Kəskin sinə ağrısı • Ağır vəziyyət",
    diagnosisShort: "Kəskin sinə ağrısı ilə müraciət",
    title: "Kəskin sinə ağrısı ilə müraciət",
    clinicalBrief: "Pasiyent kəskin ürək ağrıları ilə gətirildi. Vəziyyətin ağırlığı səbəbilə təxirəsalınmaz yanaşma tələb olundu.",
    clinicalPicture: "Pasiyent kəskin ürək ağrıları ilə gətirildi. Vəziyyətin ağırlığı səbəbilə təxirəsalınmaz yanaşma tələb olundu.",
    outcomeShort: "Əməliyyat uğurlu tamamlandı. Stabil vəziyyətdə müalicə və nəzarət planı ilə davam edildi.",
    outcome: "Əməliyyat uğurlu tamamlandı. Stabil vəziyyətdə müalicə və nəzarət planı ilə davam edildi.",
    tags: ["Təcili", "Təhlükəsiz", "Nəzarət"]
  }
];

const StoryCard = ({ story, index, onClick }) => {
  const { t } = useApp();
  
  const getTagIcon = (tag) => {
    const tagLower = (tag || '').toLowerCase();
    if (tagLower.includes('bypass') || tagLower.includes('kombinə')) return <Zap size={14} />;
    if (tagLower.includes('aorta')) return <Droplet size={14} />;
    if (tagLower.includes('asd') || tagLower.includes('anadangəlmə') || tagLower.includes('congenital') || tagLower.includes('qüsurlar')) return <Heart size={14} />;
    if (tagLower.includes('risk') || tagLower.includes('təcili')) return <AlertTriangle size={14} />;
    if (tagLower.includes('yaşlı') || tagLower.includes('elderly')) return <Clock size={14} />;
    if (tagLower.includes('kontrol')) return <TrendingUp size={14} />;
    if (tagLower.includes('region') || tagLower.includes('şirvan')) return <MapPin size={14} />;
    if (tagLower.includes('sığorta')) return <Briefcase size={14} />;
    if (tagLower.includes('uğur') || tagLower.includes('uğurlu')) return <Award size={14} />;
    return <Star size={14} />;
  };

  if (!story) return null;

  return (
    <div className="story-card reveal" style={{ transitionDelay: `${index * 0.05}s` }} onClick={() => onClick(story)}>
      <div className="story-card-header">
        <div className="story-badge">
          <span className="story-age">{story.age || '—'}</span>
          <span className="story-diagnosis">{story.diagnosisShort || ''}</span>
        </div>
        <h3 className="story-title">{story.title || ''}</h3>
      </div>
      
      <div className="story-card-body">
        <div className="story-clinical-preview">
          <span className="preview-label">{t('stories.clinicalBrief') || 'Klinik mənzərə'}</span>
          <p>{story.clinicalBrief || ''}</p>
        </div>
        
        <div className="story-outcome-preview">
          <span className="preview-label outcome">{t('stories.outcome') || 'Nəticə'}</span>
          <p>{story.outcomeShort || ''}</p>
        </div>
      </div>
      
      <div className="story-tags">
        {(story.tags || []).slice(0, 3).map((tag, i) => (
          <span key={i} className="story-tag">
            {getTagIcon(tag)}
            {tag}
          </span>
        ))}
      </div>
      
      <button className="story-read-more">
        {t('stories.readMore') || 'Ətraflı oxu'} <ChevronRight size={16} />
      </button>
    </div>
  );
};

const StoryModal = ({ story, onClose, t }) => {
  if (!story) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <div className="modal-badge">
            <span className="modal-age">{story.age || '—'}</span>
            <span className="modal-diagnosis">{story.diagnosisShort || ''}</span>
          </div>
          <h2>{story.title || ''}</h2>
        </div>
        
        <div className="modal-body">
          <div className="modal-section">
            <h4>
              <FileText size={20} />
              {t('stories.clinicalPicture') || 'Klinik mənzərə'}
            </h4>
            <p>{story.clinicalPicture || story.clinicalBrief || ''}</p>
          </div>
          
          <div className="modal-section success">
            <h4>
              <CheckCircle size={20} />
              {t('stories.outcome') || 'Nəticə'}
            </h4>
            <p>{story.outcome || story.outcomeShort || ''}</p>
          </div>
          
          <div className="modal-tags">
            {(story.tags || []).map((tag, i) => (
              <span key={i} className="modal-tag">{tag}</span>
            ))}
          </div>
        </div>
        
        <div className="modal-footer">
          <Link to="/contact" className="btn btn-primary">
            {t('nav.appointment') || 'Randevu Al'} <ArrowRight size={16} />
          </Link>
          <a href="tel:*3060" className="btn btn-outline">
            <Phone size={16} /> *3060
          </a>
        </div>
      </div>
    </div>
  );
};

const Stories = () => {
  const { t } = useApp();
  useScrollReveal();
  
  // Set page title
  useEffect(() => {
    document.title = "Pasiyent Hekayələri | Dr. Beyrək Abbaszadə";
  }, []);
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStory, setSelectedStory] = useState(null);
  const [filteredStories, setFilteredStories] = useState([]);
  
  // Use the complete stories data directly
  const allStories = STORIES_DATA;
  
  // Extract unique tags/categories from stories
  const categories = [
    'all',
    ...new Set(
      allStories.flatMap(s => (s.tags && Array.isArray(s.tags) ? s.tags : []))
    )
  ];
  
  // Enhanced category icons mapping
  const categoryIcons = {
    'all': <Filter size={18} />,
    'Koronar Bypass': <Zap size={18} />,
    'Aorta Anevrizması': <Droplet size={18} />,
    'Anadangəlmə Qüsurlar': <Heart size={18} />,
    'Kombinə Əməliyyatlar': <Scissors size={18} />,
    'Yaşlı Pasiyent': <Clock size={18} />,
    'Yüksək Risk': <AlertTriangle size={18} />,
    'CABG x4': <Activity size={18} />,
    'CABG x3': <Activity size={18} />,
    'ASD': <Heart size={18} />,
    'Region': <MapPin size={18} />,
    'Şirvan': <Award size={18} />,
    'İcbari sığorta': <Briefcase size={18} />,
    'Kontrol': <TrendingUp size={18} />,
    'Reabilitasiya': <Shield size={18} />,
    'Açıq Ürək': <Heart size={18} />,
    'Təcili': <AlertTriangle size={18} />,
    'Bypass': <Zap size={18} />,
    'Korreksiya': <CheckCircle size={18} />,
    'Trombektomiya': <Scissors size={18} />,
    'Uğurlu': <Award size={18} />,
    'İkinci rəy': <Users size={18} />,
    'Etibar': <Shield size={18} />,
    'Normal': <CheckCircle size={18} />,
    'Tarixi': <Award size={18} />,
    'Komanda': <Users size={18} />,
    'Uğur': <Award size={18} />,
    'Təhlükəsiz': <Shield size={18} />,
    'Nəzarət': <Activity size={18} />
  };
  
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredStories(allStories);
    } else {
      setFilteredStories(
        allStories.filter(s => 
          s.tags && Array.isArray(s.tags) && s.tags.includes(selectedCategory)
        )
      );
    }
  }, [selectedCategory, allStories]);
  
  const stats = [
    { icon: <Heart size={24} />, value: '250+', label: t('stories.totalSurgeries') || 'Uğurlu əməliyyat' },
    { icon: <Users size={24} />, value: '12', label: t('stories.featuredStories') || 'Klinik hal' },
    { icon: <Award size={24} />, value: '99%', label: t('stories.successRate') || 'Uğur dərəcəsi' },
    { icon: <Clock size={24} />, value: '24/7', label: t('stories.emergencySupport') || 'Təcili dəstək' },
  ];
  
  return (
    <main className="stories-page">
      {/* Hero Section */}
      <section className="stories-hero">
        <div className="hero-bg-gradient">
          <div className="hero-particles">
            {[...Array(30)].map((_, i) => (
              <span key={i} className="hero-particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${6 + Math.random() * 8}s`,
              }} />
            ))}
          </div>
        </div>
        
        <div className="container stories-hero-inner">
          <div className="stories-hero-content">
            <div className="hero-badge animate-fade-up">
              <Heart size={16} />
              {t('stories.badge') || 'Pasiyent Hekayələri'}
            </div>
            <h1 className="stories-h1 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              {t('stories.title') || 'Pasiyent Hekayələri'}
            </h1>
            <p className="stories-subtitle animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {t('stories.subtitle') || 'Real klinik uğurlar, real nəticələr'}
            </p>
            <p className="stories-desc animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {t('stories.desc') || 'Aşağıdakı hekayələr Dr. Beyrək Abbaszadənin klinik təcrübəsindən seçilmiş nümunələrdir. Pasiyentlərin məxfiliyi qorunur, məlumatlar anonim təqdim olunur.'}
            </p>
            <div className="stories-hero-actions animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <a href="tel:*3060" className="btn btn-emergency">
                <Phone size={18} />
                {t('stories.emergencyCall') || 'Təcili hallar üçün: *3060 (24/7 növbətçi xətt)'}
              </a>
            </div>
          </div>
          
          <div className="stories-hero-stats">
            {stats.map((stat, idx) => (
              <div key={idx} className="hero-stat-card reveal" style={{ transitionDelay: `${0.2 + idx * 0.1}s` }}>
                <div className="hero-stat-icon">{stat.icon}</div>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* What You Get Banner */}
      <div className="what-you-get">
        <div className="container">
          <div className="wyg-inner">
            <div className="wyg-icon">
              <Award size={32} />
            </div>
            <div className="wyg-text">
              <h3>{t('stories.whatYouGet') || 'Nə əldə edirsiniz?'}</h3>
              <p>{t('stories.whatYouGetDesc') || 'Fərdi qiymətləndirmə, dəqiq planlama və əməliyyat sonrası nəzarət. Məqsəd — yalnız müdaxilə deyil, uzunmüddətli sağlamlıqdır.'}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Categories Filter */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag reveal">{t('stories.categoriesTag') || 'Sürətli baxış'}</span>
            <h2 className="section-title reveal delay-100">{t('stories.categoriesTitle') || 'Hekayə kateqoriyaları'}</h2>
            <p className="section-desc reveal delay-200">{t('stories.categoriesDesc') || 'Aşağıdakı etiketlər hekayələri daha rahat anlamağa kömək edir.'}</p>
          </div>
          
          <div className="categories-filter">
            {categories.slice(0, 16).map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {categoryIcons[cat] || <Heart size={18} />}
                <span>{cat === 'all' ? (t('stories.all') || 'Hamısı') : cat}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Clinical Cases Section Header */}
      <section className="section stories-grid-section">
        <div className="container">
          <div className="clinical-cases-header">
            <div className="clinical-header-content">
              <span className="clinical-badge">Klinik nümunələr</span>
              <h2 className="clinical-title">Pasiyent hekayələri</h2>
              <p className="clinical-description">Hər hekayədə "Klinik mənzərə" və "Nəticə" qısa, aydın şəkildə təqdim olunur.</p>
            </div>
          </div>
          
          <div className="stories-grid">
            {filteredStories.map((story, idx) => (
              <StoryCard key={story.id || idx} story={story} index={idx} onClick={setSelectedStory} />
            ))}
          </div>
          
          {filteredStories.length === 0 && (
            <div className="no-results">
              <Heart size={48} />
              <p>{t('stories.noResults') || 'Bu kateqoriyada hekayə tapılmadı.'}</p>
            </div>
          )}
        </div>
      </section>
      
      {/* CTA Banner */}
      <section className="cta-banner stories-cta">
        <div className="container cta-inner">
          <div className="cta-text reveal-left">
            <h2>{t('stories.ctaTitle') || 'Sizin də hekayəniz olsun istəyirsiniz?'}</h2>
            <p>{t('stories.ctaDesc') || 'Sağlamlığınızla bağlı atacağınız addımda sizə dəstək olmaqdan qürur duyarıq.'}</p>
          </div>
          <div className="cta-actions reveal-right">
            <Link to="/contact" className="btn btn-primary btn-large">
              {t('nav.appointment') || 'Randevu Al'}
            </Link>
            <a href="tel:0125993060" className="btn btn-outline-light">
              012 599 30 60
            </a>
          </div>
        </div>
      </section>
      
      {/* Educational Note */}
      <div className="educational-note">
        <div className="container">
          <div className="note-content">
            <Shield size={20} />
            <p>Qeyd: Bu hekayələr maarifləndirmə məqsədi daşıyır. Diaqnoz və müalicə planı yalnız müayinə və tibbi qiymətləndirmə ilə müəyyən edilir.</p>
          </div>
        </div>
      </div>
      
      {/* Modal */}
      {selectedStory && (
        <StoryModal story={selectedStory} onClose={() => setSelectedStory(null)} t={t} />
      )}
    </main>
  );
};

export default Stories;