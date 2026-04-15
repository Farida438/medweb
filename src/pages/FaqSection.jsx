// FaqSection.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronDown, 
  Mail, 
  Send, 
  Phone, 
  MessageCircle, 
  CheckCircle, 
  HelpCircle,
  Heart,
  Award,
  Clock
} from 'lucide-react';
import './FaqSection.css';

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    question: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // FAQ data based on reference image
  const faqData = [
    {
      question: "Açıq ürək əməliyyatı nədir və nə vaxt lazımdır?",
      answer: "Açıq ürək əməliyyatı, döş sümüyünün kəsilməsi və ürəyin dayandırılaraq süni qan dövranı aparatına qoşulması ilə həyata keçirilən cərrahi müdaxilədir. Koronar bypass, ürək qapaq əməliyyatları, anadangəlmə qüsurların (ASD, VSD) düzəldilməsi, aorta anevrizması cərrahiyyəsi kimi hallarda tətbiq edilir. Dərman müalicəsinə cavab verməyən ağır hallarda, həyat keyfiyyətini bərpa etmək üçün lazımdır."
    },
    {
      question: "ASD (qulaqcıqlar arası çəpər defekti) müalicə olunmazsa nə baş verər?",
      answer: "ASD müalicə olunmazsa, tədricən ağciyər damarlarında təzyiq artır (pulmonar hipertenziya), sağ ürək kameraları genişlənir, ürək çatışmazlığı, ritm pozğunluqları (atriyal fibrillyasiya) və hətta Eisenmenger sindromu inkişaf edə bilər. Bu səbəbdən erkən diaqnoz və müalicə həyati əhəmiyyət daşıyır. Müasir üsullarla (klapanla bağlanma və ya açıq cərrahiyyə) uğurla müalicə olunur."
    },
    {
      question: "Koronar bypass əməliyyatı nə zaman tələb olunur?",
      answer: "Koronar bypass (CABG) aşağıdakı hallarda tələb olunur: Sol əsas koronar arteriyada (LMCA) 50% və ya daha çox stenoz olduqda; Üç damar koronar xəstəliyində; Dərman müalicəsi və stentləməyə baxmayaraq davam edən sinə ağrıları olduqda; Sol mədəciyin funksiyası azalmış (EF <40%) diabetik pasiyentlərdə çoxdamar xəstəliyində. Bypass əməliyyatı uzunmüddətli sağqalma və həyat keyfiyyətini yaxşılaşdırır."
    },
    {
      question: "EF 30% olduqda əməliyyat mümkündürmü?",
      answer: "Bəli, EF 30% (sol mədəciyin atım fraksiyası) olan pasiyentlərdə də ürək əməliyyatı mümkündür. Ancaq bu, yüksək riskli qrupdur və xüsusi preoperativ hazırlıq, optimal dərman müalicəsi, təcrübəli anestezioloq və cərrah komandası tələb edir. Dr. Beyrək bu cür mürəkkəb hallarda xaricdə imtina edilmiş pasiyentləri uğurla əməliyyat edib. Əməliyyatdan sonra EF vaxtla yüksələ bilər."
    },
    {
      question: "Minimal invaziv əməliyyat nədir?",
      answer: "Minimal invaziv ürək cərrahiyyəsi, döş sümüyü tam kəsilmədən, kiçik kəsiklər (3-6 sm) vasitəsilə həyata keçirilən müasir cərrahi üsuldur. Endoskopik qapaq əməliyyatları, torakotomiya olmadan ASD bağlanması, robot-yardımlı bypass əməliyyatları bu qrupa aiddir. Üstünlükləri: daha az ağrı, qan itkisinin azalması, qısa xəstəxana qalış müddəti (3-5 gün), çapıqların minimal olması və tez sosial həyata dönüş."
    },
    {
      question: "Əməliyyat icbari tibbi sığorta ilə mümkündürmü?",
      answer: "Azərbaycanda icbari tibbi sığorta (İTS) ürək-damar əməliyyatlarının müəyyən hissəsini əhatə edir. Lakin hər bir pasiyentin vəziyyəti və əməliyyat növünə görə dəqiq məlumat üçün İTS ilə əlaqə saxlanılmalıdır. Klinikamızda sizə lazımi sənədlərin hazırlanmasında və sığorta prosedurlarının rəsmiləşdirilməsində köməklik göstərilir. Ətraflı məlumat üçün bizimlə əlaqə saxlayın."
    },
    {
      question: "Aorta anevrizması nə vaxt təhlükəlidir?",
      answer: "Aorta anevrizması aşağıdakı hallarda təhlükəli sayılır: Diametri 5.5 sm-dən böyük olduqda (qarın aortası üçün 5 sm); Sürətli böyümə (6 ayda >0.5 sm); Ağrı, disfagiya, səs kısıqlığı kimi simptomlar yarandıqda; Diseksiya (qatların ayrılması) əlamətləri olduqda. Yırtılma riski yüksək olduqda cərrahi müdaxilə (stent-qreft və ya açıq rezeksiya) həyat qurtarır."
    },
    {
      question: "Varikoz venaların müalicə üsulları hansılardır?",
      answer: "Müasir varikoz müalicə üsulları: Endovenoz lazer ablasiya (EVLA) – lazer enerjisi ilə zədəli venanın bağlanması; Skleroterapiya – xüsusi dərmanın vena içərisinə vurulması; Mikroflebektomiya – kiçik kəsiklərlə venaların çıxarılması; Radyofrekans ablasiya (RFA). Bütün üsullar ambulator şəraitdə, lokal anesteziya ilə həyata keçirilir, ağrısızdır və xəstə eyni gün evə qayıda bilər. Dr. Beyrək ən uyğun metodun seçilməsində fərdi yanaşma tətbiq edir."
    },
    {
      question: "Xaricə getmək lazımdırım?",
      answer: "Xeyr, mütləq deyil! Azərbaycanda Dr. Beyrək rəhbərliyində beynəlxalq standartlarda ürək-damar cərrahiyyəsi xidmətləri göstərilir. Müasir avadanlıq, Avropa və ABŞ-da təcrübə keçmiş cərrah heyəti, minimal invaziv üsullar və qabaqcıl reanimasiya şəraiti ilə xaricdə müalicəyə ehtiyac qalmır. Xaricdə imtina edilmiş çətin hallar belə uğurla əməliyyat olunur. Həm də qohumlarınızın yaxınlığı, dil və mədəniyyət uyğunluğu sağalma prosesinə müsbət təsir edir."
    }
  ];

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.question.trim()) {
      alert("Zəhmət olmasa bütün sahələri doldurun!");
      return;
    }
    if (!formData.email.includes('@')) {
      alert("Düzgün e-poçt ünvanı daxil edin!");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Submitted question:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', question: '' });
    setIsSubmitting(false);
    
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  // Scroll reveal effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.faq-reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="faq-section">
      {/* Animated background particles */}
      <div className="faq-bg-particles">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="faq-particle" 
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${8 + Math.random() * 10}s`,
              width: `${2 + Math.random() * 6}px`,
              height: `${2 + Math.random() * 6}px`
            }}
          />
        ))}
      </div>

      <div className="container">
        {/* Section Header */}
        <div className="faq-header faq-reveal">
          <div className="faq-badge">
            <HelpCircle size={16} />
            <span>Sual – Cavab</span>
          </div>
          <h2 className="faq-title">
            Ürək Əməliyyatları Haqqında 
            <span className="faq-title-highlight">  Ən Çox Verilən Suallar</span>
          </h2>
          <p className="faq-subtitle">
            Kardiocərrahiyyə ilə bağlı bütün suallarınıza peşəkar cavablar. 
            Aşağıda ən çox maraqlanılan mövzuları tapa bilərsiniz.
          </p>
        </div>

        <div className="faq-grid">
          {/* Left Column - FAQ Accordion */}
          <div className="faq-accordion-col faq-reveal">
            <div className="faq-stats-mini">
              <div className="faq-stat-mini">
                <Award size={18} />
                <span>150+ uğurlu əməliyyat</span>
              </div>
              <div className="faq-stat-mini">
                <Heart size={18} />
                <span>9 əsas sual</span>
              </div>
              <div className="faq-stat-mini">
                <Clock size={18} />
                <span>Sürətli cavab</span>
              </div>
            </div>

            <div className="faq-accordion">
              {faqData.map((item, index) => (
                <div 
                  key={index} 
                  className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                >
                  <button 
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <ChevronDown 
                      size={20} 
                      className={`faq-chevron ${activeIndex === index ? 'rotated' : ''}`}
                    />
                  </button>
                  <div className="faq-answer">
                    <div className="faq-answer-inner">
                      {item.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="faq-contact-col faq-reveal">
            <div className="faq-contact-card">
              <div className="faq-contact-header">
                <div className="faq-contact-icon">
                  <MessageCircle size={28} />
                </div>
                <h3>Sualınızı Göndərin</h3>
                <p>Cavablandıra bilmədiyimiz bir sual yoxdur. Formu doldurun, 24 saat ərzində peşəkar komandamız sizə geri dönüş etsin.</p>
              </div>

              {isSubmitted && (
                <div className="faq-success-message">
                  <CheckCircle size={20} />
                  <span>Sualınız uğurla göndərildi! Tezliklə cavablandıracağıq.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="faq-form">
                <div className="faq-form-group">
                  <label htmlFor="name">Adınız *</label>
                  <div className="faq-input-wrapper">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Əli Hüseynov"
                      className="faq-input"
                    />
                  </div>
                </div>

                <div className="faq-form-group">
                  <label htmlFor="email">E-poçt *</label>
                  <div className="faq-input-wrapper">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="example@email.com"
                      className="faq-input"
                    />
                  </div>
                </div>

                <div className="faq-form-group">
                  <label htmlFor="question">Sualınız *</label>
                  <div className="faq-input-wrapper">
                    <textarea
                      id="question"
                      name="question"
                      value={formData.question}
                      onChange={handleInputChange}
                      placeholder="Ürək əməliyyatı ilə bağlı sualınızı buraya yazın..."
                      rows="4"
                      className="faq-textarea"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="faq-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Göndərilir...</>
                  ) : (
                    <>
                      <Send size={18} />
                      Sualı Göndər
                    </>
                  )}
                </button>
              </form>

              <div className="faq-contact-info">
                <div className="faq-contact-info-item">
                  <Phone size={16} />
                  <a href="tel:+994508846614">+994 50 884 66 14</a>
                </div>
                <div className="faq-contact-info-item">
                  <Mail size={16} />
                  <a href="mailto:info@drbeyrek.az">info@drbeyrek.az</a>
                </div>
                <div className="faq-contact-note">
                  * Bütün suallar məxfi qaydada işlənir və şəxsi məlumatlarınız üçüncü tərəflərlə paylaşılmır.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional CTA */}
        <div className="faq-bottom-cta faq-reveal">
          <div className="faq-bottom-cta-content">
            <span className="faq-bottom-cta-icon">❤️</span>
            <div className="faq-bottom-cta-text">
              <strong>Təcili sualınız var?</strong>
              <p>Birbaşa həkimimizlə əlaqə saxlayın - 24/7 onlayn konsultasiya mümkündür.</p>
            </div>
            <a href="tel:+994508846614" className="faq-call-btn">
              <Phone size={18} />
              Zəng edin
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;