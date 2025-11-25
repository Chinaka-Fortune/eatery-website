import React from "react";
import "./DashBoard.css";
import "../component/GeneralStyles.css";
const LandingDashboard = () => {
  return (
    <div className="container-fluid mt-5 ">
      <div
        className="row d-flex justify-content-center align-items-center mx-auto"
        style={{ width: 95 + "%" }}
      >
        <div className=""></div>
        <div className="gap-4 d-flex justify-content-betweeen  flex-wrap">
          <div className="col-10 col-sm-8 col-md-5 col-lg-4 generalColor2 d-flex justify-content-around align-items-center py-4 rounded ">
            <div className="">
              <div className="fw-bolder fs-4 text-muted">1271</div>
              <div className="fw-bolder fs-4 text-muted">Order</div>
            </div>
            <div className="">
              <div className="icon-box">
                <i class="bi bi-bag-check-fill fs-4 fw-bolder  text-muted"></i>
              </div>
            </div>
          </div>
          <div className="col-10 col-sm-8 col-md-5 col-lg-4 generalColor2 d-flex justify-content-around align-items-center py-4 rounded ">
            <div className="">
              <div className="fw-bolder fs-4 text-muted">54</div>
              <div className="fw-bolder fs-4 text-muted">Message</div>
            </div>
            <div className="">
              <div className="icon-box">
                <i class="bi bi-envelope fs-4 fw-bolder  text-muted"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingDashboard;
