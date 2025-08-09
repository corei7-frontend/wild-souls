import React from 'react'

function Shirinlik() {
  return (
    <>
    <div className="shirinlik">
    <div className="container">
        <div className="row d-flex justify-content-around">
            <div className="col-lg-4 col-md-5 col-12 text-lg-start text-center">
                <img className="img-fluid" src="./img/shirin.png" alt=""/>
                <p className="text-secondary pt-4">Salty</p>
                <h3 className="fs-2  fw-bolder">Coleslaw with <br />
                     High Fibre Tahini</h3>
            </div>
            <div className="col-lg-4 col-md-5 col-12 text-lg-start text-center pt-5">
                <img className="img-fluid" src="./img/shirinli.png" alt=""/>
                <p className="text-secondary pt-4">Sweet</p>
                <h3 className=" fs-2 fw-bolder">Wild Hummus</h3>
            </div>
            <div className="col-lg-4 col-5 col-12 text-lg-start text-center">
                <img className="img-fluid" src="./img/shirinlik.png" alt=""/>
                <p className="text-secondary pt-4">Salty</p>
                <h3 className=" fs-2  fw-bolder">Wild 6 Ingredient <br />
                     Granola</h3>
            </div>
        </div>
    </div>
 </div> 
    </>
  )
}

export default Shirinlik