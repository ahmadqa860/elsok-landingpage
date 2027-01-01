import React  from 'react'
import Form from '../common/form';
import Joi from "joi-browser";
import http from "../../services/httpService";
import {apiUrl} from "../../config.json";

import LoadingPage from "../utils/loadingPage";
import "../css/auth.css";

const LISTING_TYPES = {
  sale: "للبيع",
  rent: "للإيجار",
};

const PROPERTY_TYPES = {
  apartment: "شقة",
  villa: "فيلا",
  land: "أرض",
  commercial: "محل تجاري",
  office: "مكتب",
  warehouse: "مستودع",
  other: "أخرى",
};

const CURRENCIES = {
  ILS: "شيكل",
  JOD: "دينار",
  USD: "دولار",
};

const optionalField = Joi.any().optional();

class AddNewProduct extends Form{

    state={
        data:{
            title:"",
            listing_type:"",
            property_type:"",
            price:"",
            currency:"ILS",
            city_id:"",
            neighborhood:"",
            address:"",
            bedrooms:"",
            bathrooms:"",
            area_size:"",
            description:"",
            uploadImages:[],
        },
        imagesArray:[],
        errors:{},
        cities:[],
        categories:[],
        loading: false,
        fetching: true,
    };

    async componentDidMount(){
        const [{data: cities}, {data: categories}] = await Promise.all([
            http.get(`${apiUrl}/cities`),
            http.get(`${apiUrl}/categories`),
        ]);
        this.setState({
            cities: cities || [],
            categories: categories || [],
            fetching: false,
        });

        const scrollToSection = () => {
            const section = document.getElementById("addProduct");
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

    schema={
        title: Joi.string().required().label("العنوان").error(() => ({
            message: "أدخل عنوان الإعلان",
        })),
        listing_type: Joi.required().label("نوع الإعلان").error(() => ({
            message: "اختر نوع الإعلان",
        })),
        property_type: Joi.required().label("نوع العقار").error(() => ({
            message: "اختر نوع العقار",
        })),
        price: Joi.number().required().label("السعر").error(() => ({
            message: "أدخل السعر",
        })),
        currency: optionalField,
        city_id: optionalField,
        neighborhood: optionalField,
        address: optionalField,
        bedrooms: optionalField,
        bathrooms: optionalField,
        area_size: optionalField,
        description: optionalField,
        uploadImages: optionalField,
    };

    handleSelect = (event) => {
        const { name, value } = event.target;
        const data = { ...this.state.data };
        data[name] = value;
        this.setState({ data });
        const errors = { ...this.state.errors };
        delete errors[name];
        this.setState({ errors });
    };

    handleFileSelected = (event) => {
        const { data } = this.state;
        const selectedFilesArray = Array.from(event.target.files || []);
        const imagesArray = selectedFilesArray.map((file) =>
            URL.createObjectURL(file)
        );
        data.uploadImages = selectedFilesArray;
        this.setState({ data, imagesArray });
    };

    removeNewImage = (index) => {
        const { data, imagesArray } = this.state;
        data.uploadImages = data.uploadImages.filter((_, i) => i !== index);
        this.setState({
            data,
            imagesArray: imagesArray.filter((_, i) => i !== index),
        });
    };

    doSubmit = async () => {
        const { data, categories, cities } = this.state;
        let { loading } = this.state;
        loading = true;
        this.setState({loading});

        if (!data.uploadImages || data.uploadImages.length === 0) {
            this.setState({
                loading: false,
                errors: { uploadImages: "أضف صورة واحدة على الأقل للإعلان" },
            });
            return;
        }

        const realEstateCategory = (categories || []).find(
            (c) => c.categorie_url === "immovables"
        );
        const categorie_id = realEstateCategory
            ? realEstateCategory.id
            : (categories[0] && categories[0].id) || "";

        const city = (cities || []).find(
            (c) => String(c.arb_name || c.eng_name) === String(data.city_id)
        );
        const cityName = city
            ? city.arb_name || city.eng_name
            : data.city_id;

        const specs = [
            data.listing_type && `نوع الإعلان: ${LISTING_TYPES[data.listing_type] || data.listing_type}`,
            data.property_type && `نوع العقار: ${PROPERTY_TYPES[data.property_type] || data.property_type}`,
            cityName && `المدينة: ${cityName}`,
            data.neighborhood && `الحي: ${data.neighborhood}`,
            data.address && `العنوان: ${data.address}`,
            data.bedrooms && `غرف النوم: ${data.bedrooms}`,
            data.bathrooms && `الحمامات: ${data.bathrooms}`,
            data.area_size && `المساحة: ${data.area_size} م²`,
        ]
            .filter(Boolean)
            .join("\n");

        const description = [data.description, specs]
            .filter(Boolean)
            .join("\n\n---\n");

        var bodyFormData = new FormData();
        bodyFormData.append('categorie_id', categorie_id);
        bodyFormData.append('product_title', data.title);
        bodyFormData.append('product_description', description);
        bodyFormData.append('product_price', data.price);
        bodyFormData.append('device', 'web');
        data.uploadImages.forEach((file) => {
            bodyFormData.append('uploadImages[]', file);
        });

        try{
            await http.post(`${apiUrl}/my-listings`, bodyFormData);
            this.props.history.replace("/thank-you");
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
                        : "حدث خطأ أثناء حفظ الإعلان — حاول مرة أخرى";
            }
            this.setState({ errors: err });
        }
    }

    renderOptions(options, placeholder) {
        return (
            <React.Fragment>
                <option value="">{placeholder}</option>
                {Object.entries(options).map(([key, label]) => (
                    <option key={key} value={key}>
                        {label}
                    </option>
                ))}
            </React.Fragment>
        );
    }

    renderSelectField(name, label, options, placeholder) {
        const { data, errors } = this.state;
        return (
            <div className="form-group">
                <label htmlFor={name}>{label}:</label>
                <select
                    name={name}
                    id={name}
                    className="form-control"
                    value={data[name]}
                    onChange={this.handleSelect}
                >
                    {this.renderOptions(options, placeholder)}
                </select>
                {errors[name] && (
                    <div className="form-text text-danger">{errors[name]}</div>
                )}
            </div>
        );
    }

    render() {
        const { cities, loading, fetching, imagesArray, errors } =
            this.state;
        const { data } = this.state;

        if (fetching) return <LoadingPage />;

        return (
            <section id="addProduct" className="elsok-auth-section">
                <div className="container">
                    <div className="elsok-auth-head">
                        <span className="elsok-eyebrow">أضف إعلانك</span>
                        <h2 className="elsok-title">أضف إعلان عقاري جديد</h2>
                        <p className="elsok-subtitle">
                            املأ بيانات العقار وأرفق الصور — وسيظهر إعلانك للمشترين مباشرة.
                        </p>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-md-10">
                            <div className="elsok-auth-card">
                                {!loading && (
                                <form className="elsok-auth-form" onSubmit={this.handleSubmit} autoComplete="off" method="POST" encType="multipart/form-data">
                                    {this.renderInput("title", "عنوان الإعلان:")}

                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            {this.renderSelectField(
                                                "listing_type",
                                                "نوع الإعلان",
                                                LISTING_TYPES,
                                                "اختر"
                                            )}
                                        </div>
                                        <div className="col-12 col-md-6">
                                            {this.renderSelectField(
                                                "property_type",
                                                "نوع العقار",
                                                PROPERTY_TYPES,
                                                "اختر"
                                            )}
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            {this.renderInput("price", "السعر:")}
                                        </div>
                                        <div className="col-12 col-md-6">
                                            {this.renderSelectField(
                                                "currency",
                                                "العملة",
                                                CURRENCIES,
                                                "اختر"
                                            )}
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="city_id">المدينة:</label>
                                        <select
                                            name="city_id"
                                            id="city_id"
                                            className="form-control"
                                            value={data.city_id}
                                            onChange={this.handleSelect}
                                        >
                                            <option value="">اختر</option>
                                            {cities.map((city) => (
                                                <option key={city._id} value={city.arb_name || city.eng_name}>
                                                    {city.arb_name || city.eng_name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.city_id && (
                                            <div className="form-text text-danger">{errors.city_id}</div>
                                        )}
                                    </div>

                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            {this.renderInput("neighborhood", "الحي:")}
                                        </div>
                                        <div className="col-12 col-md-6">
                                            {this.renderInput("address", "العنوان:")}
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-12 col-md-4">
                                            {this.renderInput("bedrooms", "غرف النوم:")}
                                        </div>
                                        <div className="col-12 col-md-4">
                                            {this.renderInput("bathrooms", "الحمامات:")}
                                        </div>
                                        <div className="col-12 col-md-4">
                                            {this.renderInput("area_size", "المساحة (م²):")}
                                        </div>
                                    </div>

                                    {this.renderTextarea("description", "وصف العقار")}

                                    <div className="form-group">
                                        <label htmlFor="images">صور العقار:</label>
                                        <input
                                            type="file"
                                            name="images"
                                            id="images"
                                            onChange={this.handleFileSelected}
                                            multiple
                                            accept="image/png,image/jpeg,image/webp,image/jpg"
                                            className="form-control"
                                        />
                                        {errors.uploadImages && (
                                            <div className="form-text text-danger">{errors.uploadImages}</div>
                                        )}
                                        <div className="d-flex flex-wrap mt-2">
                                            {imagesArray.map((image, index) => (
                                                <div className="image m-1" key={`new-${index}`}>
                                                    <img
                                                        src={image}
                                                        alt={image}
                                                        height="100px"
                                                        width="130px"
                                                        style={{ objectFit: "cover", borderRadius: "10px" }}
                                                    />
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => this.removeNewImage(index)}
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {errors.form && (
                                        <p className="form-text text-danger" style={{ textAlign: "center" }}>
                                            {errors.form}
                                        </p>
                                    )}
                                    {this.renderButton("نشر الإعلان")}

                                    <div className="elsok-auth-note">
                                        <p>
                                            <i className="fas fa-info-circle" aria-hidden="true"></i>
                                            <strong>ملاحظة هامة!</strong> بعد نشر الإعلان يمكنك
                                            متابعته وتعديله من صفحة "إعلاناتي" في الموقع.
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
        )
    }
}

export default AddNewProduct;
