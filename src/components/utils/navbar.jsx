import React, { Component } from "react";
import Logo from "../../img/logo/ElsokLogo.svg";
import { frontendUrl } from "../../config.json";

class Navbar extends Component {
  render() {
    return (
      <nav
        className="navbar navbar-expand-lg navbar-light fixed-top py-3 navbar-scrolled"
        id="mainNav"
      >
        <div className="container">
          <a
            className="navbar-brand js-scroll-trigger"
            href="#page-top"
            aria-label="السوق - الرئيسية"
          >
            <img src={Logo} width="85" alt="السوق" />
          </a>
          <button
            className="navbar-toggler navbar-toggler-right"
            type="button"
            data-toggle="collapse"
            data-target="#navbarResponsive"
            aria-controls="navbarResponsive"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav ml-auto my-2 my-lg-0">
              <li className="nav-item">
                <a className="nav-link js-scroll-trigger active" href="#page-top">
                  الرئيسية
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link js-scroll-trigger" href="#entry">
                  كيف يعمل
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link js-scroll-trigger" href="#services">
                  مميزاتنا
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link js-scroll-trigger" href="#categories">
                  التصنيفات
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link js-scroll-trigger" href="#contact">
                  اتصل بنا
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link js-scroll-trigger elsok-nav-cta"
                  href={`${frontendUrl}/real-estate`}
                >
                  تصفح الإعلانات
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
