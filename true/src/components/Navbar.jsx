function Navbar() {
  return (
    <>
      <div className="black-phone h-25 p-1 pt-3">
        <p className="black d-flex justify-content-center align-items-center ">
          Free shipping in Greece for Wild orders over 50 euros!
        </p>
      </div>
      <div className="header-img">
        <div className="navbar pt-4">
          <div className="container align-items-start">
            <ul className="navbar-nav d-md-flex d-none flex-lg-row gap-5">
              <li className="fs-4">Products</li>
              <li className="fs-4">Who we are</li>
              <li className="fs-4">Concept Store</li>
            </ul>
            <img src="./public/img/tepaga.png" alt="" />
            <ul className="navbar-nav d-md-flex d-none flex-lg-row gap-5">
              <li className="fs-4">Recipes</li>
              <li className="fs-4">Log In</li>
              <li className="fs-4">Cart (0)</li>
            </ul>
            <ul className="navbar-nav d-md-flex d-none">
              <li className="fs-4">EN</li>
            </ul>
          </div>
        </div>
        <div className="header-title">
          <div className="container d-flex flex-column justify-content-end flex-wrap">
            <h3 className="display-2 three text-center flex-wrap">
              Taste theWild. <br />
              Find your Soul.
            </h3>
            <div className="d-flex head-butto justify-content-end">
              <button className="hade-button px-5">
                <p className="text-light pishir">Our Website use cookies</p>{" "}
              </button>
            </div>
            <button className="head-button border-0  py-3  d-flex ">
              <h1 className="text-light rounded-5">v</h1>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
