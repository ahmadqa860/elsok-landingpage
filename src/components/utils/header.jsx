import React from "react";
import heroImg from "../../img/real-estate/coast-aerial-1.jpg";
import { frontendUrl } from "../../config.json";

const Header = () => {
  return (
    <header
      className="elsok-hero"
      style={{ backgroundImage: `linear-gradient(rgba(10, 18, 32, 0.62), rgba(10, 18, 32, 0.45)), url(${heroImg})` }}
    >
      <div className="container">
        <div className="elsok-hero-content">
          <span className="elsok-hero-badge">
            <i className="fas fa-map-marked-alt" aria-hidden="true"></i> السوق —
            منصة الإعلانات العقارية
          </span>
          <h1>
            بيع، شراء أو إيجار —
            <br />
            <span className="elsok-hero-accent">كل عقاراتك في مكان واحد</span>
          </h1>
          <p className="elsok-hero-sub">
            شقق، فلل، أراضي، محلات تجارية ومكاتب في كل المدن — سجّل مجاناً
            وانشر إعلانك في دقائق، وتواصل مع المهتمين مباشرة بدون وسيط.
          </p>
          <div className="elsok-hero-actions">
            <a href={`${frontendUrl}/real-estate`} className="elsok-btn elsok-btn-primary">
              <i className="fas fa-search" aria-hidden="true"></i> تصفح
              الإعلانات
            </a>
            <a href="#categories" className="elsok-btn elsok-btn-ghost">
              <i className="fas fa-building" aria-hidden="true"></i> تصفح
              التصنيفات
            </a>
          </div>
          <ul className="elsok-hero-trust">
            <li>
              <i className="fas fa-gift" aria-hidden="true"></i> إعلان مجاني
              100%
            </li>
            <li>
              <i className="fas fa-phone-alt" aria-hidden="true"></i> تواصل
              مباشر
            </li>
            <li>
              <i className="fas fa-city" aria-hidden="true"></i> كل المدن
            </li>
            <li>
              <i className="fas fa-search" aria-hidden="true"></i> بيع وإيجار
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
