import React from 'react'
import Header from './components/Header'
import img from "./assets/images/eximg.avif"
import img1 from "./assets/images/ofimg1.avif"
import img2 from "./assets/images/ofimg2.avif"
import img3 from "./assets/images/ofimg3.avif"
import img4 from "./assets/images/ofimg4.avif"
import img5 from "./assets/images/ofimg5.avif"
import img6 from "./assets/images/ofimg6.avif"
import DifferentSlider from './components/DifferentSlider'
import Footer from './components/Footer'
const Offer = () => {
    return (
        <>
            <div className="container-fluid">
                {/* Header start */}
                <Header />
                {/* Header end */}
                <div className="row" id="image">
                    <div className="col-sm-12">
                        <img src={img} alt="" style={{ height: "700px", width: "100%" }} />
                    </div>
                </div>
                <div className="col-sm-12 text-center">
                    <h1 className='h1 heading display-5'>CURATED EXPERIENCES BY TAJ
                    </h1>
                </div>
                <div className="col-sm-12 text-center">
                    <h5 className='fw-light'>Discover an exquisite collection of experiences—romantic escapes, family delights, <br />bold adventures and signature indulgences. Each is thoughtfully crafted to immerse you in the warmth, charm and elegance that define every stay.</h5>
                </div>
                {/* card section start */}
                <div className="row text-center my-5">
                    <div className="col-sm-10 mx-auto">
                        <div className="row">
                            <div className="col-sm-4">
                                <div className="card" style={{ height: "100px" }}>
                                    <img src={img4} className="card-img-top" alt="..." />
                                    <div className="card-body text-start">
                                        <h5 className="card-title">WATCH TOWER DINING</h5>

                                        <p className="card-text">
                                            Taj Fisherman’s Cove Resort & Spa, Chennai offers a hidden, dreamy four-course feast in a charming thatched gazebo, with sweeping ...
                                        </p>

                                        <a href="#" className="btn btn-warning">VISIT HOTEL</a>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4">
                                <div className="card" style={{ width: "" }}>
                                    <img src={img1} className="card-img-top" alt="..." />
                                    <div className="card-body text-start">
                                        <h5 className="card-title">WATCH TOWER DINING</h5>

                                        <p className="card-text">
                                            Taj Fisherman’s Cove Resort & Spa, Chennai offers a hidden, dreamy four-course feast in a charming thatched gazebo, with sweeping ...
                                        </p>

                                        <a href="#" className="btn btn-warning">VISIT HOTEL</a>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4">
                                <div className="card" style={{ width: "" }}>
                                    <img src={img2} className="card-img-top" alt="..." />
                                    <div className="card-body text-start">
                                        <h5 className="card-title">WATCH TOWER DINING</h5>

                                        <p className="card-text">
                                            Taj Fisherman’s Cove Resort & Spa, Chennai offers a hidden, dreamy four-course feast in a charming thatched gazebo, with sweeping ...
                                        </p>

                                        <a href="#" className="btn btn-warning">VISIT HOTEL</a>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row my-5">
                            <div className="col-sm-4">
                                <div className="card" style={{ width: "" }}>
                                    <img src={img1} className="card-img-top" alt="..." />
                                    <div className="card-body text-start">
                                        <h5 className="card-title">WATCH TOWER DINING</h5>

                                        <p className="card-text">
                                            Taj Fisherman’s Cove Resort & Spa, Chennai offers a hidden, dreamy four-course feast in a charming thatched gazebo, with sweeping ...
                                        </p>

                                        <a href="#" className="btn btn-warning">VISIT HOTEL</a>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4">
                                <div className="card" style={{ width: "" }}>
                                    <img src={img5} className="card-img-top" alt="..." />
                                    <div className="card-body text-start">
                                        <h5 className="card-title">WATCH TOWER DINING</h5>

                                        <p className="card-text">
                                            Taj Fisherman’s Cove Resort & Spa, Chennai offers a hidden, dreamy four-course feast in a charming thatched gazebo, with sweeping ...
                                        </p>

                                        <a href="#" className="btn btn-warning">VISIT HOTEL</a>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4">
                                <div className="card" style={{ width: "" }}>
                                    <img src={img6} className="card-img-top" alt="..." />
                                    <div className="card-body text-start">
                                        <h5 className="card-title">WATCH TOWER DINING</h5>

                                        <p className="card-text">
                                            Taj Fisherman’s Cove Resort & Spa, Chennai offers a hidden, dreamy four-course feast in a charming thatched gazebo, with sweeping ...
                                        </p>

                                        <a href="#" className="btn btn-warning">VISIT HOTEL</a>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* card section end */}
            <div className="row bg-light">
                <div className="col-sm-12">
                    {/* different slider start */}
            <DifferentSlider/>
            {/* different slider end */}
                </div>
            </div>
            

            {/* footer start */}
            <Footer/>
            {/* footer end */}


            </div>



        </>
    )
}

export default Offer