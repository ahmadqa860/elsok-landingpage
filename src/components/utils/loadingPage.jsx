import React from "react";
import Loader from 'react-loader-spinner';
import "react-loader-spinner/dist/loader/css/react-spinner-loader.css";

const LoadingPage = () => {
  return (
    <div className="elsok-loading">
      <Loader
        type="TailSpin"
        color="#f4623a"
        height={56}
        width={56}
        timeout={0}
      />
      <p className="elsok-loading-text">جاري التحميل</p>
    </div>
  );
};

export default LoadingPage;
