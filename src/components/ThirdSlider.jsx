import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import img from "../assets/images/img11.avif"
import img1 from "../assets/images/img12.avif"
import img2 from "../assets/images/img13.avif"
import img3 from "../assets/images/img.avif"
import img4 from "../assets/images/img10.avif"

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
const ThirdSlider = () => {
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
                    
                            <div class="card" style={{height:"300px"}}>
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
                    
                            <div class="card" style={{height:"300px"}}>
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
                    
                            <div class="card" style={{height:"300px"}}>
                                <img src={img4} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px"}}>
                                <img src={img2} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px"}}>
                                <img src={img1} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    
                            <div class="card" style={{height:"300px",}}>
                                <img src={img2} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div>
                </SwiperSlide>
                <SwiperSlide><div className="card">
                    
                            <div class="card" style={{height:"300px"}}>
                                <img src={img3} class="card-img-top" alt="..."/>
                           
                        </div>
                        <div className="box1"></div>

                    </div></SwiperSlide>
            </Swiper>
        </>
    );
}





export default ThirdSlider