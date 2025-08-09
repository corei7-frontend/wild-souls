import React from "react";

function Garden() {
  return (
    <>
      <div className="gaplar">
        <div className="container">
          <div className="row gapir ">
            <div className="col-xl-4 col-12  d-flex text-center justify-content-center align-items-center  ">
              <div className="sozlar  ">
                <div className="img">
                  <img src="/img/gaplar.png" alt="" />
                  <h5 className="p-3">POPANGADA</h5>
                  <p>
                    A different shop in the center of Athens grinds <br />
                    fruit, offers butter made from just one <br />
                    ingredient, and halva flavors that confirm that <br />
                    healthy can be delicious.
                  </p>
                </div>
              </div>
            </div>
            <div className=" col-xl-4 col-12  d-flex text-center gap justify-content-center  mb-5">
              <h4>
                Words <br />
                from the <br />
                soul!
              </h4>
            </div>
            <div className=" col-xl-4 col-12  d-flex text-center justify-content-center align-items-center">
              <div className="sozlar ">
                <div className="img">
                  <img src="/img/gaplar.png" alt="" />
                  <h5 className="p-3">Athens Voice</h5>
                  <p>
                    {" "}
                    Wild Souls works mainly with sesame and nut <br />
                    products pistachio, hazelnut, almond, <br />
                    cashews, creating hellish spreads that you <br />
                    want to swallow with the jar.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12">
             <div className="d-flex justify-content-center gap-5 pb-3">
               <button className=" fantaziya text-bg-light  p-2 "></button>
               <button className=" fantaziyalar  text-bg-dark p-2"></button>
             </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Garden;
