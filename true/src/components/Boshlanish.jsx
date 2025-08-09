import React from "react";

function Boshlanish() {
  return (
    <>
      <div className="uy-xona">
        <div className="container">
          <div className="row align-items-end">
            <div className="col-lg-5 col-12 text-lg-start text-center">
              <div className="lion py-5">
                <h3 className="display-3 fw-bold">
                  The <br /> Concept <br /> Store
                </h3>
                <p className=" py-4">
                  We invite you to explore it, live it, and take <br />
                  photographs of it. But be careful, it is very <br />
                  addictive!
                </p>
                <button className="text-bg-dark text-light px-md-5 px-0 rounded-4  ">
                  DISCOVER MORE!
                </button>
              </div>
            </div>
            <div className="col-lg-7 col-12 uy">
              <img className="img-fluid" src="./img/hero.png" alt="" />
              <img className="img-fluid" src="./img/kaktus-xona.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Boshlanish;
