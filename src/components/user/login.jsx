import React from "react";
import Joi from "joi-browser";
import userService from "../../services/userService";

import Form from "../common/form";
import LoadingPage from "../utils/loadingPage";
import { frontendUrl } from "../../config.json";
import "../css/auth.css";

export function getSafeNext(search) {
  const params = new URLSearchParams(search || "");
  const next = params.get("next") || "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "";
}

class Login extends Form {
  state = {
    data: { email: "", password: "" },
    errors: {},
    loading: false,
  };

  componentDidMount() {
    const scrollToSection = () => {
      const section = document.getElementById("login");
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
    email: Joi.string().required().email().label("Email").error(() => {
      return {
        message: "خطأ في ادخال البريد الالكتروني",
      };
    }),
    password: Joi.string().required().label("Password").error(() => {
      return {
        message: "أدخل كلمة المرور",
      };
    }),
  };

  doSubmit = async () => {
    const { data } = this.state;
    this.setState({ loading: true });
    try {
      await userService.login(data.email, data.password);
      window.location.href = `${frontendUrl}/add-real-estate-ad`;
    } catch (ex) {
      this.setState({ loading: false });
      const resp = ex.response && ex.response.data;
      const errors = (resp && resp.errors) || {};
      const err = {};
      for (const error in errors) {
        err[error] = errors[error][0];
      }
      if (!Object.keys(err).length) {
        err.password =
          (resp && (resp.message || resp.error)) ||
          "خطأ في تسجيل الدخول — تحقق من البريد وكلمة المرور";
      }
      this.setState({ errors: err });
    }
  };

  render() {
    const { loading } = this.state;
    const signupHref = `${frontendUrl}/signup`;

    return (
      <section id="login" className="elsok-auth-section">
        <div className="container">
          <div className="elsok-auth-head">
            <span className="elsok-eyebrow">مرحباً بعودتك</span>
            <h2 className="elsok-title">سجّل دخولك</h2>
            <p className="elsok-subtitle">
              أدخل بريدك الإلكتروني وكلمة المرور للمتابعة إلى حسابك.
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
                    {this.renderButton("تسجيل الدخول")}

                    <p className="elsok-auth-switch">
                      ليس لديك حساب؟{" "}
                      <a href={signupHref}>سجّل حسابك مجاناً</a>
                    </p>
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

export default Login;
