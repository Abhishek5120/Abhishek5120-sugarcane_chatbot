import React from "react";
import "./HomePage.css";

const stats = [
  { value: "50+", label: "Varieties", icon: "🌱" },
  { value: "12", label: "Months Season", icon: "📅" },
  { value: "300+", label: "Uses", icon: "🍬" },
  { value: "2nd", label: "Largest Crop India", icon: "🏆" },
];

const tips = [
  {
    icon: "💧",
    title: "सिंचाई प्रबंधन",
    titleEn: "Irrigation Management",
    desc: "गन्ने को प्रति सप्ताह 25–30 मिमी पानी चाहिए। ड्रिप सिंचाई से 30% पानी बचाएं।",
  },
  {
    icon: "🌿",
    title: "खाद और उर्वरक",
    titleEn: "Fertilizers & Manure",
    desc: "नाइट्रोजन, फॉस्फोरस और पोटाश का सही अनुपात — बुवाई के 30 व 90 दिन बाद दें।",
  },
  {
    icon: "🐛",
    title: "कीट नियंत्रण",
    titleEn: "Pest Control",
    desc: "तना छेदक और पाइरिल्ला से बचाव के लिए जैविक कीटनाशक का उपयोग करें।",
  },
  {
    icon: "✂️",
    title: "कटाई का समय",
    titleEn: "Harvesting Time",
    desc: "फसल बुवाई के 10–12 महीने बाद काटें। ब्रिक्स 18–20% होने पर फसल तैयार होती है।",
  },
  {
    icon: "🧪",
    title: "मिट्टी परीक्षण",
    titleEn: "Soil Testing",
    desc: "बुवाई से पहले मिट्टी pH 6.5–7.5 सुनिश्चित करें। जैविक कार्बन बढ़ाएं।",
  },
  {
    icon: "🌾",
    title: "उन्नत किस्में",
    titleEn: "Improved Varieties",
    desc: "Co-0238, CoJ-64, और CoS-8272 जैसी उन्नत किस्में अधिक उपज देती हैं।",
  },
];

const benefits = [
  { emoji: "🍭", text: "चीनी उत्पादन" },
  { emoji: "⚡", text: "इथेनॉल ऊर्जा" },
  { emoji: "🧱", text: "बगास से ईंट" },
  { emoji: "🌿", text: "जैव खाद" },
  { emoji: "💊", text: "आयुर्वेद औषधि" },
  { emoji: "🍹", text: "गन्ने का रस" },
];

export default function HomePage() {
  return (
    <div className="hp-root">
      {/* Navbar */}
      <nav className="hp-nav">
        <div className="hp-nav-brand">
          <span className="hp-nav-icon">🌿</span>
          <span>गन्ना किसान पोर्टल</span>
        </div>
        <div className="hp-nav-links">
          <a href="#about">परिचय</a>
          <a href="#tips">सुझाव</a>
          <a href="#benefits">उपयोग</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hp-hero">
        <div className="hp-hero-bg">
          <div className="hp-cane-row">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="hp-cane-stalk" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="hp-cane-body" />
                {Array.from({ length: 5 }).map((_, j) => (
                  <div key={j} className="hp-cane-leaf" style={{
                    top: `${15 + j * 16}%`,
                    left: j % 2 === 0 ? "-28px" : "12px",
                    transform: `rotate(${j % 2 === 0 ? -30 : 30}deg)`,
                  }} />
                ))}
              </div>
            ))}
          </div>
          <div className="hp-hero-overlay" />
        </div>

        <div className="hp-hero-content">
          <div className="hp-hero-badge">🌱 स्मार्ट कृषि सहायक</div>
          <h1 className="hp-hero-title">
            गन्ना उगाएं,<br />
            <span className="hp-hero-accent">समृद्धि पाएं</span>
          </h1>
          <p className="hp-hero-sub">
            आधुनिक तकनीक और AI की मदद से गन्ने की खेती को बनाएं और भी आसान।
            हमारे चैटबॉट से पूछें — हिंदी या मैथिली में!
          </p>
          <div className="hp-hero-cta">
            <button className="hp-btn-primary" onClick={() => {
              document.getElementById("chatbot-trigger")?.click();
            }}>
              🤖 AI से पूछें
            </button>
            <button className="hp-btn-ghost" onClick={() =>
              document.getElementById("tips")?.scrollIntoView({ behavior: "smooth" })
            }>
              📖 सुझाव देखें
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="hp-stats" id="about">
        {stats.map((s) => (
          <div key={s.label} className="hp-stat-card">
            <span className="hp-stat-icon">{s.icon}</span>
            <span className="hp-stat-value">{s.value}</span>
            <span className="hp-stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Tips */}
      <section className="hp-section" id="tips">
        <div className="hp-section-header">
          <h2>खेती के महत्वपूर्ण सुझाव</h2>
          <p>Expert guidance for better yield — हर मौसम, हर चरण</p>
        </div>
        <div className="hp-tips-grid">
          {tips.map((tip) => (
            <div key={tip.title} className="hp-tip-card">
              <div className="hp-tip-icon">{tip.icon}</div>
              <div className="hp-tip-body">
                <h3>{tip.title}</h3>
                <span className="hp-tip-en">{tip.titleEn}</span>
                <p>{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="hp-benefits-section" id="benefits">
        <div className="hp-section-header light">
          <h2>गन्ने के उपयोग</h2>
          <p>एक फसल — अनेक उपयोग</p>
        </div>
        <div className="hp-benefits-grid">
          {benefits.map((b) => (
            <div key={b.text} className="hp-benefit-pill">
              <span>{b.emoji}</span>
              <span>{b.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="hp-cta-banner">
        <div className="hp-cta-inner">
          <h2>🤖 AI चैटबॉट से मदद लें</h2>
          <p>गन्ने की खेती से जुड़ा कोई भी सवाल — हमारा AI तुरंत जवाब देगा</p>
          <button className="hp-btn-primary large" onClick={() => {
            document.getElementById("chatbot-trigger")?.click();
          }}>
            चैट शुरू करें →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="hp-footer">
        <span>🌿 गन्ना किसान पोर्टल</span>
        <span>© 2025 — किसानों के लिए, किसानों द्वारा</span>
      </footer>
    </div>
  );
}
