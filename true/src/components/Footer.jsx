import React from 'react'

function Footer() {
  return (
    <>
     <div className="footer">
    <div className="container">
        <div className="row">
            <div className="col-12 text-center imglar"><img src="./img/bo'yoq.png" alt=""/></div>
            <div className="col-lg-6 col-12 text-ls-start text-center">
                 <h3 className="display-3 fw-bolder">Stay Wild!</h3>
                 <p className="fs-6 pt-3">Write your email </p>
               <p>-------------------</p>
                 <h5 className="pt-5 display-6">Follow Us</h5>
                 <div className="d-flex gap-3 pt-3">
                     <i className="fs-3  fw-medium fa-brands fa-instagram"></i>
                     <i className="fs-3  fw-medium fa-brands fa-facebook"></i>
                 </div>
<div className="d-flex gap-3 fw-bold fs-2 pt-5 ">
                     <i className="fa-brands fa-cc-visa"></i>
                     <i className="fa-brands fa-cc-mastercard"></i>
                     <i className="fa-brands fa-cc-discover"></i>
                     <i className="fa-brands fa-cc-paypal"></i>
</div>
<p className="pt-4">Copyright 2021 Wild Souls <br />
    Website by Big Horror   +   No Matter</p>
            </div>
            <div className="col-md-3 col-12 text-lg-start text-center py-5">
                <h4 className="fw-bold">Products</h4>
                <p>Sesame Βutter / Tahini</p>
                <p>Nut Butters</p>
                <p>Honey</p>
                <p>Marmalades</p>
                <p>Halva</p>
                <p>Dry Nuts</p>
                <p>Open Sesame</p>
                <p>Gift Card</p>
                <h4>Contact</h4>
                <p>info@wildsouls.gr</p>
                <p>+30 210 3231 438</p>
            </div>
            <div className=" col-md-3 col-12 text-lg-start text-center py-5">
                <h4 className="fw-bold">Company</h4>
                <p>Who we are</p>
                <p>Our Wild Way</p>
                <p>Concept Store</p>
                <p>The Five Treasures</p>
                <p>Recipes</p>
                <h4>Help</h4>
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>
                <p>Cookies</p>
                <p>Payment Methods</p>
                <p>Shipping & Returns</p>
            </div>
            <div className="col-12 py-5">
                <img className="img-fluid" src="./img/footer.png" alt=""/>
            </div>
        </div>
    </div>
 </div>
    </>
  )
}

export default Footer