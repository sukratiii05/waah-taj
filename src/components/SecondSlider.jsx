import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import img from "../assets/images/img7.avif"
import img1 from "../assets/images/img8.avif"
import img2 from "../assets/images/img9.avif"
import img3 from "../assets/images/img6.avif"
import img4 from "../assets/images/img5.avif"

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
const SecondSlider = () => {
    return (
        <>
            <Swiper
                slidesPerView={3}
                spaceBetween={30}
                pagination={{
                    clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img1} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide><div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img2} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
                <SwiperSlide><div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img3} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
                <SwiperSlide><div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img4} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img2} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img1} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img2} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide><div className="card">
                    
                            <div class="card" style={{height:"300px", }}>
                                <img src={img3} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
            </Swiper>
        </>
    );
}





export default SecondSlider