import React from "react";

function Ajoyib() {
  return (
    <>
      <div className="ajoyib ">
        <div className="container d-flex flex-wrap">
          <div className="row  d-flex flex-wrap">
            <div className=" d-flex justify-content-between flex-wrap">
              <div className="col-lg-3 col-md-5 col-12 m-auto d-flex flex-wrap">
                <div className="one d-flex flex-wrap">
                  <img
                    className="img-fluid"
                    src="./public/img/one-vitamin.png"
                    alt=""
                  />
                  <h5 className="fs-3  ajoyib-text">
                    The Wild Peanut <br /> Butter
                  </h5>
                  <p className="price">4,90</p>
                  <button className="button">Buy Now!</button>
                </div>
              </div>
              <div className="col-lg-3 col-md-5 col-12 m-auto d-flex flex-wrap">
                <div className="two d-flex flex-wrap">
                  <img
                    className="img-fluid"
                    src="./public/img/two-vitamin.png"
                    alt=""
                  />
                  <h5 className="fs-3 ajoyib-text">
                    Tahini with Cocoa & <br /> Honey
                  </h5>
                  <p>€5,90</p>
                  <button className="buttonli">Buy Now!</button>
                </div>
              </div>
              <div className="col-lg-3 col-md-5 col-12 m-auto d-flex flex-wrap">
                <div className="tree d-flex flex-wrap">
                  <img
                    className="img-fluid"
                    src="./public/img/tree-vitamin.png"
                    alt=""
                  />
                  <h5 className="fs-3 ajoyib-text">
                    The Wild Hazelnut <br /> Butter
                  </h5>
                  <p>€6,90</p>
                  <button className="buttonni">Buy Now!</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Ajoyib;
