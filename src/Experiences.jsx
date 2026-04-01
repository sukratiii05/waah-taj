import React from 'react'
import Header from './components/Header'
import DifferentSlider from './components/DifferentSlider'
import Footer from './components/Footer'
import img from "./assets/images/ofimg.avif"
import img1 from "./assets/images/eximg1.avif"
import img2 from "./assets/images/eximg2.avif"
import img3 from "./assets/images/eximg3.avif"
import img4 from "./assets/images/eximg4.avif"
const Experiences = () => {
  return (
    <>
      <div className="container-fluid">
        {/* header start */}
        <Header />
        {/* header end */}
        <div className="row" >
          <div className="col-sm-12" id="image">

            <h1 className='heading2 fw-light'>OFFERS <br />& PROMOTIONS</h1>
          </div>
        </div>
        <div className="col-sm-12 text-center">
          <h1 className='h1 heading display-5'>TAJ INNERCIRCLE<br />
            MEMBER RATES
          </h1>
        </div>
        {/* 1 card section start */}
        <div className="row text-center">
          <div className="col-sm-10 mx-auto">
            <div className='row  text-center ms-5 my-4'>
              <div className="col-sm-6 text-center ">
                <div className="card" style={{ width: "" }}>
                  <img src={img1} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Taj Holidays - Early Bird Offer</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="card" style={{ width: "" }}>
                  <img src={img4} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Celebrating Our Bond – Double The Joy</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="row text-center ms-5 my-4">
              <div className="col-sm-6">
                <div className="card" style={{ width: "" }}>
                  <img src={img3} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Taj Holidays - Early Bird Offer</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="card" style={{ width: "" }}>
                  <img src={img2} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Perfect Staycations – Summer Escapes</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 1 card section end */}
        <a href="#" className="text-center">Load more</a>
        <div className="col-sm-12 text-center">
          <h1 className='h1 heading display-5'>EXCLUSIVE OFFERS

          </h1>
        </div>
        {/* 2 card section start */}
        <div className="row text-center">
          <div className="col-sm-10 mx-auto">
            <div className='row  text-center ms-5 my-4'>
              <div className="col-sm-6 text-center ">
                <div className="card" style={{ width: "" }}>
                  <img src={img1} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Suite Surprises - Member Only</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="card" style={{ width: "" }}>
                  <img src={img4} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Soulful Abodes</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="row text-center ms-5 my-4">
              <div className="col-sm-6">
                <div className="card" style={{ width: "" }}>
                  <img src={img3} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Taj Holidays</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="card" style={{ width: "" }}>
                  <img src={img2} className="card-img-top" alt="..." />
                  <div className="card-body text-start">
                    <h5 className="card-title">Stay A Bit Longer - Breakfast Inclusive</h5>

                    <p className="card-text">
                      Discover journeys where joy, wonder and warmth come together—shaping memories that stay with you.
                      Enjoy 20% savings on specially curated Taj Holidays...
                      <br />
                      Validity: 03 Mar 2026 - 30 Apr 2026
                    </p>

                    <a href="#" className="btn btn-warning">Join Now</a>
                    <a href="#" className="ms-2">Know more</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 2 card section end */}
        <div className="row my-4 bg-light">
          <div className="col-sm-12">
            {/* differentslider start  */}
            <DifferentSlider />
            {/* differentslider end */}
          </div>
        </div>
        {/* footer start */}
        <Footer />
        {/* footer end */}



      </div>
    </>
  )
}

export default Experiences