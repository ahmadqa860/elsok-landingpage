import React from "react";
import Joi from "joi-browser";
import userService from "../../services/userService";
import {apiUrl, frontendUrl} from "../../config.json";
import http from "../../services/httpService";

import Form from "../common/form";
import LoadingPage from "../utils/loadingPage";
import "../css/auth.css";


class AddUser extends Form {
  
  state = {
    data: { name: "", mobile: "", address: "", city_id: "" },
    userType: "3",
    cities: [],
    errors: {},
    loading: false,
  };
  
  async componentDidMount(){
    const {data}  = await http.get(`${apiUrl}/cities`);
    this.setState({cities:data});

    const scrollToSection = () => {
      const section = document.getElementById("addUser");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (document.readyState === "complete") {
      setTimeout(scrollToSection, 300);
    } else {
      window.addEventListener("load", () => setTimeout(scrollToSection, 300), {
        once: true,
      });
    }
  }

  schema = {
    city_id: Joi.required().label("المدينة").error(() => {
      return {
        message: 'عليك أختيار التصنيف',
      };
    }),
    name: Joi.string().required().label("الاسم").error(() => {
      return {
        message: 'عليك ادخال الأسم',
      };
    }),
    mobile: Joi.string().required().regex(/^[0-9+\-\s()]+$/).label("الهاتف").error(() => {
      return {
        message: 'أدخل رقم الهاتف مكون من ارقام',
      };
    }),
    address: Joi.string().required().label("العنوان").error(() => {
      return {
        message: 'عليك ادخال العنوان',
      };
    }),
  };

  doSubmit = async () => {
    try {
      let { loading } = this.state;
      const { data } = this.state;
      const { userType } = this.state;
      data.mobile = (data.mobile || "").replace(/\D/g, "");
      loading = true;
      this.setState({loading});
      await userService.registerUser(data, userType);
      window.location.href = `${frontendUrl}/add-real-estate-ad`;
      
    }catch (ex) {
      this.setState({ loading: false });
      const resp = ex.response && ex.response.data;
      const errors = (resp && resp.errors) || {};
      const err = {};
      for (const error in errors) {
        err[error] = errors[error][0];
      }
      if (!Object.keys(err).length) {
        const serverMsg = resp && resp.message;
        err.form =
          serverMsg && !/SQLSTATE|exception|trace/i.test(serverMsg)
            ? serverMsg
            : "حدث خطأ أثناء حفظ البيانات — حاول مرة أخرى";
      }
      this.setState({ errors: err });

    }
  };

  render() {
    const {loading, cities, errors} = this.state;
    return (

      <section id="addUser" className="elsok-auth-section">
        <div className="container">
          <div className="elsok-auth-head">
            <span className="elsok-eyebrow">خطوة أخيرة</span>
            <h2 className="elsok-title">أدخل معلوماتك الخاصة</h2>
            <p className="elsok-subtitle">
              أكمل بياناتك الشخصية لإتمام إنشاء حسابك ونشر إعلانك.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8">
              <div className="elsok-auth-card">
                {!loading && (
                  <form
                    className="elsok-auth-form"
                    onSubmit={this.handleSubmit}
                    autoComplete="off"
                    method="POST"
                  >
                    {this.renderInput("name", "الأسم الكامل:")}
                    {this.renderInput("mobile", "رقم الهاتف:")}
                    <div className="form-group">
                      <label htmlFor="city_id">أختار البلد:</label>
                      <select
                        name="city_id"
                        id="city_id"
                        className="form-control"
                        defaultValue=""
                        onChange={this.handleChange}
                      >
                        <option value="">أختار التصنيف</option> 
                          {cities.map((city)=>(
                            <option key={city._id} value={city._id}>{city.arb_name}</option> 
                          ))} 
                      </select>
                      {errors.city_id && (
                        <div className="form-text text-danger">{errors.city_id}</div>
                      )}
                    </div>
                    {this.renderInput("address", "العنوان:")}
                    {errors.form && (
                      <p className="form-text text-danger" style={{ textAlign: "center" }}>
                        {errors.form}
                      </p>
                    )}
                    {this.renderButton("أكمل")}

                    <div className="elsok-auth-note">
                      <p>
                        <i className="fas fa-info-circle" aria-hidden="true"></i>
                        <strong>ملاحظة هامة!</strong> بعد إكمال بياناتك ستنتقل مباشرة
                        لإضافة إعلانك العقاري.
                      </p>
                    </div>
                  </form>
                )}

                {loading && (<LoadingPage/>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default AddUser;
