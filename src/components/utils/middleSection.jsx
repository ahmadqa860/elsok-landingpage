import React from "react";

const STEPS = [
  {
    num: "١",
    title: "سجّل حسابك",
    text: "أنشئ حسابك المجاني في أقل من دقيقة — بالإيميل وكلمة مرور فقط.",
    icon: "fas fa-user-plus",
  },
  {
    num: "٢",
    title: "انشر إعلانك",
    text: "أضف صور العقار والسعر والموقع ونوع الإعلان (بيع أو إيجار).",
    icon: "fas fa-bullhorn",
  },
  {
    num: "٣",
    title: "تواصل وابدأ",
    text: "تواصل مع المهتمين مباشرة عبر الجوال — بدون وسيط وبدون عمولة.",
    icon: "fas fa-handshake",
  },
];

const middleSection = () => {
  return (
    <section className="page-section elsok-section-light" id="entry">
      <div className="container">
        <div className="elsok-section-head">
          <span className="elsok-eyebrow">ابدأ الآن</span>
          <h2 className="elsok-title">كيف يعمل السوق؟</h2>
          <hr className="divider my-4" />
          <p className="elsok-subtitle">
            ثلاث خطوات تفصلك عن نشر إعلانك العقاري الأول
          </p>
        </div>
        <div className="row">
          {STEPS.map((step) => (
            <div className="col-lg-4 col-md-6 mb-4" key={step.num}>
              <div className="elsok-step">
                <div className="elsok-step-icon">
                  <i className={step.icon} aria-hidden="true"></i>
                </div>
                <div className="elsok-step-num">{step.num}</div>
                <h3 className="elsok-step-title">{step.title}</h3>
                <p className="elsok-step-text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default middleSection;
