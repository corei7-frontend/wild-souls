import React from 'react'

function Nuqtasi() {
  return (
    <>
    <div className="foydali">
    <div className="container">
        <div className="row ">
            <div className="col-xl-6 col-12  ">
                <div className="nuqtadan-biri d-flex flex-lg-row flex-column align-items-center ">
                   <div className="foydalisi  m-lg-0 m-auto text-lg-start text-center ">
                     <h3 className="display-4 px-5 py-5 fw-bold">Wild Halva</h3>
                     <h4 className="fs-2 fw-bolder px-5 pb-5">A magical seed..</h4>
                     <p className="px-5 textcha fw-normal"> It is neither a dessert nor a snack <br />
                         nor a proper meal. It is, though, all <br />
                          these simultaneously. It is what <br />
                           you want it to be.</p>
                            <h4 className="price px-5">500G | FROM 8,90€</h4>
                            <button className="text-bg-dark ps-5 pe-5 rounded-4 border-0 my-4  ms-5">DISCOVER THEM NOW!</button>
                   </div>
                        <div className="foydalimi   ">
                            <img className="foydasi     img-fluid " src="./img/to'nka.png" alt=""/>
                        </div>
                </div> 
            </div>
            <div className="col-xl-6 col-12 text-xl-start text-center">
                <div className="nuqta-text pt-5 d-flex flex-row flex-column align-items-center ">
                   <img className="img-fluid" src="./img/xati.png" alt=""/>
                   <h3 className="fs-2 fw-bolder">Spread your Love <br />
                     with a Wild Gift!</h3>
                     <button className="py-2 px-5 rounded-5 text-bg-dark text-light border-0 mt-3">DISCOVER THEM NOW!</button>
                </div>
            </div>
        </div>
    </div>
  </div>
    </>
  )
}

export default Nuqtasi