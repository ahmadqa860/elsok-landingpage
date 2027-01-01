import React from "react";
import aptImg from "../../img/real-estate/apt-living-1.jpg";
import villaImg from "../../img/real-estate/villa-2.jpg";
import landImg from "../../img/real-estate/land-2.jpg";
import shopImg from "../../img/real-estate/shop-2.jpg";
import officeImg from "../../img/real-estate/office-1.jpg";
import warehouseImg from "../../img/real-estate/warehouse-3.jpg";
import { frontendUrl } from "../../config.json";

const CATEGORIES = [
  {
    img: aptImg,
    name: "شقق سكنية",
    desc: "للبيع والإيجار",
    alt: "شقة سكنية",
  },
  {
    img: villaImg,
    name: "فلل وبيوت",
    desc: "مستقلة وفاخرة",
    alt: "فيلا",
  },
  {
    img: landImg,
    name: "أراضي",
    desc: "سكنية وتجارية",
    alt: "أرض فارغة",
  },
  {
    img: shopImg,
    name: "محلات تجارية",
    desc: "للبيع والإيجار",
    alt: "محل تجاري",
  },
  {
    img: officeImg,
    name: "مكاتب",
    desc: "للأعمال والشركات",
    alt: "مكتب",
  },
  {
    img: warehouseImg,
    name: "مستودعات",
    desc: "تخزين ولوجستيات",
    alt: "مستودع",
  },
];

const CategoryList = () => {
  return (
    <section className="page-section elsok-section-light" id="categories">
      <div className="container">
        <div className="elsok-section-head">
          <span className="elsok-eyebrow">التصنيفات</span>
          <h2 className="elsok-title">تصفح حسب نوع العقار</h2>
          <hr className="divider my-4" />
          <p className="elsok-subtitle">
            كل ما تحتاجه للبيع أو الإيجار — اختر التصنيف المناسب لك
          </p>
        </div>
      </div>
      <div className="container-fluid p-0">
        <div className="row no-gutters">
          {CATEGORIES.map((cat) => (
            <div className="col-lg-4 col-sm-6" key={cat.name}>
              <div className="portfolio-box elsok-cat-box">
                <img className="img-fluid" src={cat.img} alt={cat.alt} />
                <div className="portfolio-box-caption">
                  <div className="project-category elsok-cat-name">
                    {cat.name}
                  </div>
                  <div className="project-name elsok-cat-desc">{cat.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="container text-center mt-5">
        <p className="elsok-cat-note">
          لديك عقار في أحد هذه التصنيفات؟
        </p>
        <a href={`${frontendUrl}/add-real-estate-ad`} className="elsok-btn elsok-btn-primary">
          <i className="fas fa-plus-circle" aria-hidden="true"></i> انشر إعلانك
          مجاناً
        </a>
      </div>
    </section>
  );
};

export default CategoryList;
