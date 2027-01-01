import React from "react";
import Logo from "../../img/logo/ElsokLogo.svg";
import { frontendUrl } from "../../config.json";
import "../css/footer.css";

const Footer = () => {
  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="elsok-footer page-footer font-small stylish-color-dark">
      <div className="container">
        <div className="elsok-footer-main row">
          <div className="col-lg-5 col-md-6 elsok-footer-col">
            <a
              href="#page-top"
              onClick={scrollToTop}
              className="elsok-footer-brand"
              aria-label="السوق - الرئيسية"
            >
              <span className="elsok-footer-brand-mark">
                <img src={Logo} alt="السوق" />
              </span>
              <span className="elsok-footer-brand-name">السوق</span>
            </a>
            <p className="elsok-footer-text">
              «السوق» منصة إعلانات عقارية عربية — انشر إعلانك مجاناً أو تصفح
              شقق، فلل، أراضي، محلات ومكاتب للبيع والإيجار في كل المدن.
              تواصل مباشر مع المعلن بدون وسيط.
            </p>
            <div className="elsok-footer-social">
              <a
                href="https://www.facebook.com/Elsok-105165524642234"
                target="_blank"
                rel="noopener noreferrer"
                className="elsok-footer-social-link"
                aria-label="صفحة فيسبوك"
              >
                <i className="fab fa-facebook-f" aria-hidden="true"></i>
              </a>
              <a
                href="mailto:elsok.group@gmail.com"
                className="elsok-footer-social-link"
                aria-label="البريد الإلكتروني"
              >
                <i className="fas fa-envelope" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 elsok-footer-col">
            <h5 className="elsok-footer-title">روابط سريعة</h5>
            <ul className="elsok-footer-links list-unstyled">
              <li>
                <a className="elsok-footer-link" href="#entry">
                  <i className="fas fa-info-circle" aria-hidden="true"></i>
                  كيف يعمل السوق
                </a>
              </li>
              <li>
                <a className="elsok-footer-link" href="#services">
                  <i className="fas fa-star" aria-hidden="true"></i> مميزاتنا
                </a>
              </li>
              <li>
                <a className="elsok-footer-link" href="#categories">
                  <i className="fas fa-th-large" aria-hidden="true"></i> تصفح
                  التصنيفات
                </a>
              </li>
              <li>
                <a className="elsok-footer-link" href={`${frontendUrl}/real-estate`}>
                  <i className="fas fa-search" aria-hidden="true"></i> تصفح
                  الإعلانات
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6 elsok-footer-col">
            <h5 className="elsok-footer-title">تواصل معنا</h5>
            <ul className="elsok-footer-links list-unstyled">
              <li>
                <a
                  href="mailto:elsok.group@gmail.com"
                  className="elsok-footer-link"
                  dir="ltr"
                >
                  <i className="fas fa-envelope" aria-hidden="true"></i>
                  elsok.group@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/Elsok-105165524642234"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="elsok-footer-link"
                >
                  <i className="fab fa-facebook-f" aria-hidden="true"></i>
                  صفحة فيسبوك
                </a>
              </li>
              <li>
                <a className="elsok-footer-link" href="#contact">
                  <i className="fas fa-headset" aria-hidden="true"></i> مركز
                  المساعدة
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="elsok-footer-bottom">
          <div className="elsok-footer-copy footer-copyright">
            © {new Date().getFullYear()} السوق — جميع الحقوق محفوظة
          </div>
          <a
            href="#page-top"
            onClick={scrollToTop}
            className="elsok-footer-top"
          >
            <i className="fas fa-arrow-up" aria-hidden="true"></i>
            <span>العودة للأعلى</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
