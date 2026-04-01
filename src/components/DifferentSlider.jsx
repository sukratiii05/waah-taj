import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import img from "../assets/images/img7.avif"
import img1 from "../assets/images/img8.avif"
import img2 from "../assets/images/img9.avif"
import img3 from "../assets/images/img6.avif"
import img4 from "../assets/images/img5.avif"
import img5 from "../assets/images/img18.avif"

const DifferentSlider = () => {
    return (

        <>
            <div className="row"  >
                 
                    <div className="row  my-5" >
                        <div className="col-sm-10  mx-auto py-5 " id="img4" >
                            <Swiper
                                slidesPerView={'auto'}
                                spaceBetween={30}
                                pagination={{
                                    clickable: true,
                                }}
                                modules={[Pagination]}
                                className="mySwiper"
                            >
                                <SwiperSlide>
                                    <div className="card" >
                                        <img src={img} alt="" />
                                    </div>
                                    <div className="box2" ></div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img1} alt="" />
                                    </div>
                                    <div className="box2" ></div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img2} alt="" />
                                    </div><div className="box2" ></div>
                                </SwiperSlide>
                                <SwiperSlide><div className="card">
                                    <img src={img3} alt="" /><div className="box2" ></div>
                                </div></SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img4} alt="" /><div className="box2" ></div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img5} alt="" /><div className="box2" ></div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img3} alt="" />
                                    </div><div className="box2" ></div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img2} alt="" />
                                    </div><div className="box2" ></div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="card">
                                        <img src={img1} alt="" />
                                    </div><div className="box2" ></div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
               
            </div>
        </>
    )
}

export default DifferentSlider