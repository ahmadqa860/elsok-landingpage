import React from "react";
import Joi from "joi-browser";
import userService from "../../services/userService";

import Form from "../common/form";
import LoadingPage from "../utils/loadingPage";
import { frontendUrl } from "../../config.json";
import "../css/auth.css";

class Signup extends Form {
  state = {
    data: { email: "", password: "", password_confirmation: "" },
    errors: {},
    loading: false,
  };

  componentDidMount() {
    const scrollToSignup = () => {
      if (window.location.hash !== "#signup") return;
      const section = document.getElementById("signup");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (document.readyState === "complete") {
      setTimeout(scrollToSignup, 300);
    } else {
      window.addEventListener("load", () => setTimeout(scrollToSignup, 300), {
        once: true,
      });
    }
  }

  schema = {
    email: Joi.string().required().email().label("Email").error(() => {
      return {
        message: 'خطأ في ادخال البريد الالكتروني',
      };
    }),
    password: Joi.string().required().min(6).label("Password").error(() => {
      return {
        message: 'خطأ في ادخال كلمة السر',
      };
    }),
    password_confirmation: Joi.string()
      .required()
      .min(6)
      .label("confirm password").error(() => {
        return {
          message: 'اعد كتابة كلمة السر',
        };
      }),
  };

  doSubmit = async () => {
    const { data } = this.state;
    let { loading } = this.state;
    loading = true;
    try {
      this.setState({loading});
      await userService.register(data);
      window.location = `${frontendUrl}/add-user`;
    } catch (ex) {
      loading = false;
      this.setState({loading});
      const { data } = ex.response;
      const errors = data.errors;
      const err = {};
      for (const error in errors) {
        err[error] = errors[error][0];
      }
      this.setState({ errors: err });

    }
  };

  render() {
    const {loading} = this.state;
    const loginHref = `${frontendUrl}/signin`;

    return (
      <section id="signup" className="elsok-auth-section">
        <div className="container">
          <div className="elsok-auth-head">
            <span className="elsok-eyebrow">انضم الآن</span>
            <h2 className="elsok-title">أنشئ حسابك في دقيقة</h2>
            <p className="elsok-subtitle">
              سجّل مجاناً وانشر إعلانك العقاري الأول — بدون عمولة وبدون وسيط.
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
                    {this.renderInput("email", "عنوان البريد الالكتروني:", "email")}
                    {this.renderInput("password", "ادخل كلمة المرور:", "password")}
                    {this.renderInput(
                      "password_confirmation",
                      "اعد كلمة المرور:",
                      "password"
                    )}
                    {this.renderButton("إنشاء الحساب")}

                    <p className="elsok-auth-switch">
                      لديك حساب؟{" "}
                      <a href={loginHref}>سجّل دخولك من هنا</a>
                    </p>

                    <div className="elsok-auth-note">
                      <p>
                        <i className="fas fa-info-circle" aria-hidden="true"></i>
                        <strong>ملاحظة هامة!</strong> بعد التسجيل ستكمل بياناتك
                        ثم تنشر إعلانك مباشرة.
                      </p>
                    </div>
                  </form>
                )}

                {loading && <LoadingPage />}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default Signup;
