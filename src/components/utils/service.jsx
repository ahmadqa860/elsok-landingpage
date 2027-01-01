import React from "react";

const BENEFITS = [
  {
    icon: "fas fa-gift",
    title: "إعلان مجاني 100%",
    text: "انشر إعلاناتك العقارية بدون أي رسوم نشر أو اشتراكات شهرية.",
  },
  {
    icon: "fas fa-phone-volume",
    title: "تواصل مباشر",
    text: "رقم الجوال يظهر للمعلن مباشرة — تواصل بدون وسيط أو طرف ثالث.",
  },
  {
    icon: "fas fa-map-marked-alt",
    title: "تغطية كل المدن",
    text: "من حيفا والناصرة إلى عكا وباقي المدن والقرى — إعلانك يصل للجميع.",
  },
  {
    icon: "fas fa-search-location",
    title: "بحث وتصفية",
    text: "صفِّ الإعلانات حسب نوع العقار، المدينة، السعر، وغرف النوم.",
  },
];

const Service = () => {
  return (
    <section className="page-section elsok-section-dark" id="services">
      <div className="container">
        <div className="elsok-section-head">
          <span className="elsok-eyebrow elsok-eyebrow-light">مميزاتنا</span>
          <h2 className="elsok-title elsok-title-light">لماذا تختار السوق؟</h2>
          <hr className="divider light my-4" />
        </div>
        <div className="row">
          {BENEFITS.map((b) => (
            <div className="col-lg-3 col-md-6 text-center mb-4" key={b.title}>
              <div className="elsok-benefit">
                <div className="elsok-benefit-icon">
                  <i className={b.icon} aria-hidden="true"></i>
                </div>
                <h3 className="elsok-benefit-title">{b.title}</h3>
                <p className="elsok-benefit-text">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
