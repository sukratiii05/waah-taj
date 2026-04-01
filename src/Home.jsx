import React from 'react'
import Header from './components/Header'
import VideoSection from './components/VideoSection'
import img from "./assets/images/1.png"
import FirstSlider from './components/FirstSlider'
import img1 from './assets/images/img5.avif'
import SecondSlider from './components/SecondSlider'
import ThirdSlider from './components/ThirdSlider'
import img2 from "./assets/images/img14.avif"
import img3 from "./assets/images/img15.avif"
import img4 from "./assets/images/img16.avif"
import img5 from "./assets/images/img17.avif"
import DifferentSlider from './components/DifferentSlider'
import Footer from './components/Footer'
const Home = () => {
  return (
    <>
      <div className="container-fluid">
        {/* header start */}
        <Header />
        {/* header ended */}
        {/* VideoSection started */}
        <VideoSection />
        {/* VideoSection ended */}
        {/* PrideSection start */}
        <div className="row">
          <div className="col-sm-6 text-center mx-auto">
            <img src={img} alt="" className='img-fluid' style={{ height: "70px" }} />
          </div>
          <div className="col-sm-12 text-center">
            <h1 className='h1 heading display-5'>INDIA'S PRIDE, WORLD'S STRONGEST</h1>
          </div>
          <div className="col-sm-12 text-center">
            <h5 className='fw-light'>Taj has yet again been recognised as World’s Strongest Hotel Brand and India’s</h5><h5 className='fw-light'> Strongest Brand, across sectors, by Brand Finance 2025 Reports
            </h5>
          </div>
          <img src={img1} alt="" className='img-fluid mx-auto my-5' style={{ height: "400px", width: "950px" }} />
        </div>
        <div className="row text-center mx-5">
          <div className="col-sm-6 ">

            <h1 className='h1 heading1 display-5 my-4'>LATEST OFFERS</h1>

          </div>
          <div className="col-sm-6 fw-light fs-5 my-4">Dive into cool adventures at our picture-perfect destinations with Taj Hotels.</div>
        </div>

        {/* PrideSection end */}
        {/*1st Swiper Slider Start */}
        <div className="row mt-3 mb-5">
          <div className="col-sm-12">
            <FirstSlider />
          </div>
        </div>
        {/* 1st Swiper Slider end */}
        {/* different slider start*/}
        <div className="row">
          <div className="col-sm-12 bg-dark text-light">
            <div className="row text-center mx-5">
              <div className="col-sm-6 ">

                <h1 className='h1 heading1 display-5 my-4'>Exclusively
                  for You
                </h1>

              </div>
              <div className="col-sm-6 fw-light fs-5 my-4">Refinement and creativity intertwine with dreamlike destinations and soulful moments on each sojourn with Taj.</div>
            </div>
            <div className="row">
              <div className="col-sm-12">
                <DifferentSlider />
              </div>
            </div>
          </div>
        </div>
        {/* different slider end */}
        <div className='row'>
          <div className="col-sm-12 light">
            <div className="row text-center mx-5">
              <div className="col-sm-6">
                <h1 className='h1 heading1 display-5 mt-5'>EXPLORE</h1>
              </div>
            </div>
            <div className="row">
              <div className="col-sm-4 text-center">
                <h1 className='h1 display-5 mx-auto'>MORE</h1>
              </div>
              <div className="col-sm-6 mx-auto fw-light fs-5">
                Relaxing beach paradises, thrilling urban getaways, exotic hill stations and historic homes of royalty are all within reach.
              </div>
            </div>

            {/*2nd Swiper Slider Start */}
            <div className="row mt-3">
              <div className="col-sm-12 my-4  ">
                <SecondSlider />
              </div>
            </div>
            {/*2nd Swiper Slider end */}
          </div>
        </div>
        <div className="row">
          <div className="col-sm-6 text-center">
            <h1 className='h1 heading1 display-6 mt-5'>Our Legendary</h1>
            <h1 className='h1 display-6 '>Restaurant Brands</h1>
          </div>
          <div className="col-sm-6">
            <div className="col-sm-6 mx-auto fw-light ms-5 mt-5">
              Step into the realm of our culinary legends where a symphony of flavours enchants your taste buds, ambience embraces you in a tapestry of elegance and the genuine warmth of our service leaves you feeling truly indulged.

            </div>
          </div>
        </div>

        {/*3rd Swiper Slider Start */}
        <div className="row mt-3">
          <div className="col-sm-12 my-4  ">
            <ThirdSlider />
          </div>
        </div>
        {/*3rd Swiper Slider end */}


        <div className="row text-center mx-5">
          <div className="col-sm-6">
            <h1 className='h1 heading1 display-5 mt-5'>EVENTS AND
            </h1>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-4 text-center">
            <h1 className='h1 display-5 mx-auto'>CONFERENCES</h1>
          </div>
          <div className="col-sm-6 mx-auto fw-light fs-5">
            Taj elevates every occasion into an awe-inspiring, immersive experience to cherish forever.
          </div>
        </div>
        {/* Card Section Start */}
        <div className="row mt-4">
          <div className="col-sm-10 mx-auto">
            <div className="row">
              <div className="col-sm-4">
                <div className="card">
                  <img src={img4} alt="" />
                </div>
                <div className="box3">MEETINGS AND CONFERENCES</div>
              </div>
              <div className="col-sm-4">
                <div className="card">
                  <img src={img3} alt="" />
                </div>
                <div className="box3"></div>
              </div>

              <div className="col-sm-4">
                <div className="card">
                  <img src={img2} alt="" />
                </div>
                <div className="box3"></div>

              </div>
            </div>
          </div>
        </div>
        {/* Card Section End */}
        <div className="row text-center mx-5">
          <div className="col-sm-6">
            <h1 className='h1 heading1 display-5 mt-5'>JWELLNESS
            </h1>




            <h1 className='h1 display-5 mx-auto'>CIRCLE</h1>
          </div>
          <div className="col-sm-6 mx-auto mt-5 fw-light fs-5">
            Welcome to a sanctuary that seamlessly blends Indian heritage healing with serene contemporary comforts for the mind, body and soul.
            <br></br><br></br>
            <a href="">explore</a>
          </div>
        </div>
        <div className="row">
          <img src={img5} alt="" />
        </div>




        








      </div>

    </>
  )
}

export default Home