import React from 'react'
import vid from "../assets/vdo.mp4"
const VideoSection = () => {
  return (
    <>
    
    <div className="row" id="Video">
        <div className="col-sm-12 p-0">
            <video src={vid} className='w-100' muted loop autoPlay></video>
            <div className="box"></div>
        </div>
    </div>
   
   
   
    </>
  )
}

export default VideoSection