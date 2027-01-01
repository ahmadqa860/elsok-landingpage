import React from "react";
import ctaImg from "../../img/real-estate/for-sale-sign-1.jpg";
import { frontendUrl } from "../../config.json";

const CtaSection = () => {
  return (
    <section
      className="elsok-cta"
      id="contact"
      style={{
        backgroundImage: `linear-gradient(rgba(10, 18, 32, 0.78), rgba(10, 18, 32, 0.7)), url(${ctaImg})`,
      }}
    >
      <div className="container text-center">
        <h2 className="elsok-cta-title">هل تريد بيع أو تأجير عقارك؟</h2>
        <p className="elsok-cta-text">
          انشر إعلانك مجاناً ليصل إلى آلاف المهتمين — بالصور والسعر والموقع
          في دقائق. ولا تنسَ تصفح الإعلانات قبل أن تقرر.
        </p>
        <div className="elsok-hero-actions justify-content-center">
          <a href={`${frontendUrl}/add-real-estate-ad`} className="elsok-btn elsok-btn-primary">
            <i className="fas fa-plus-circle" aria-hidden="true"></i> انشر
            إعلانك الآن
          </a>
          <a href={`${frontendUrl}/real-estate`} className="elsok-btn elsok-btn-ghost">
            <i className="fas fa-search" aria-hidden="true"></i> تصفح
            الإعلانات
          </a>
        </div>
        <div className="elsok-cta-contact">
          <span>
            <i className="fas fa-envelope" aria-hidden="true"></i>{" "}
            <a href="mailto:elsok.group@gmail.com" dir="ltr">
              elsok.group@gmail.com
            </a>
          </span>
          <span>
            <i className="fab fa-facebook-f" aria-hidden="true"></i>{" "}
            <a
              href="https://www.facebook.com/Elsok-105165524642234"
              target="_blank"
              rel="noopener noreferrer"
            >
              صفحة فيسبوك
            </a>
          </span>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
