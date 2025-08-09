import React from 'react'

function Artzon() {
  return (
    <>
   <div className="artzon">
    <div className="container">
        <div className="row">
            <div className="col-xl-6  col-12">
                <div className="art-text text-xl-start text-center">
                    <h4 className=" display-2 fw-bold">Our <br />
                        Wild Way</h4>
                        <p>Our philosophy is present in every stage of our <br />
                             production. We are endeavoring to contribute to <br />
                              the creation of a better world.</p>
                              <button className="     rounded-4 text-bg-dark border-0  justify-content-center   ">DISCOVER MORE!</button>
                </div>
            </div>
            <div className="col-xl-6 col-12 m-auto pt-5">
                  <img className="img-fluid" src="./img/artzon.png" alt=""/>
            </div>
        </div>
    </div>
</div> 
    </>
  )
}

export default Artzon