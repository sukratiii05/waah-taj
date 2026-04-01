import React from 'react'
import img from "./assets/images/1.png"
import img1 from "./assets/images/img20.jpg"
import img2 from "./assets/images/img21.jpg"
import img3 from "./assets/images/img22.jpg"
import img4 from "./assets/images/img23.jpg"

const Contact = () => {
  return (

    <>
      <div className="row">
        <div className="col-sm-10">
          <div className="row bg-light my-5">
            <button className="btn btn-primary" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasTop" aria-controls="offcanvasTop">Toggle top offcanvas</button>

            <div className="offcanvas offcanvas-top" style={{ height: "100vh" }} tabindex="-1" id="offcanvasTop" aria-labelledby="offcanvasTopLabel">
              <div className="offcanvas-header">
                <h5 className="offcanvas-title" id="offcanvasTopLabel">

                  {/* navbar */}
                  <nav class="navbar">
                    <div class="container mt-5">
                      <a class="navbar-brand" href="#">
                        <img src={img} alt="Bootstrap" width="70px" height="60px" />
                      </a>
                    </div>
                  </nav>
                  {/* navbar */}
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
              </div>
              <div className="offcanvas-body " >
                <div className="row container-fluid my-5 bg-light">
                  <div className="col-sm-10 mx-auto">
                    <div className="row text-center">
                      <div className="col-sm-6 heading3 ">
                        <h4 className='fw-light '>NOT A MEMBER ? JOIN NOW </h4>
                        <h4 className='fw-light '>NeuPASS </h4>
                        <h4 className='fw-light '>MEMBER BENIFITS </h4>
                        <div className="row">
                          <div className="col-sm-10">
                            <div className="row">
                              <div className="col-sm-5  ">
                                <img src={img4} alt="" style={{ height: "110px", width: "200px" }} />
                                Earn & Redeem across Stays, Dining,Spas and more
                              </div>
                              <div className="col-sm-5  ms-5">
                                <img src={img1} alt="" style={{ height: "110px", width: "200px" }} />
                                Exclusive Member Rates
                              </div>
                            </div>

                            <div className="row">
                              <div className="col-sm-5  ">
                                <img src={img2} alt="" style={{ height: "110px", width: "200px" }} />
                                Special Offers for Dining & Spas
                              </div>
                              <div className="col-sm-5 ms-5">
                                <img src={img3} alt="" style={{ height: "110px", width: "200px" }} />
                                Upto 8% NeuCoins
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-center">
                          <button className="btn btn-warning">Join Now</button>
                        </div>
                      </div>
                      <div className="col-sm-6 border-start">

                        <h4 className='fw-light'>ALREADY REGISTERED ? LOGIN NOW </h4>

                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact