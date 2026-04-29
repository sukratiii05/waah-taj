import React from 'react'
import img from "../assets/images/1.png"

const Header = () => {
    return (
        <>
            
            <div className="row">
                <div className="col-sm-12 p-0">
                    {/* header started */}
                    <nav class="navbar navbar-expand-lg">
                        <div class="container-fluid">
                            <a class="navbar-brand p-2" href="#"><img src={img} alt="" className='img-fluid' style={{maxHeight:"50px"}} /></a>
                            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                                <span class="navbar-toggler-icon"></span>
                            </button>
                            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li class="nav-item p-2">
                                        <a class="nav-link active" aria-current="page" href="#">Destinations</a>
                                    </li>
                                    <li class="nav-item p-2">
                                        <a class="nav-link" href="/hotels">Hotels</a>
                                    </li>
                                    <li class="nav-item p-2">
                                        <a class="nav-link" href="/experience">Experineces</a>
                                    </li>
                                   <li class="nav-item p-2">
                                        <a class="nav-link" href="#">MemberShip</a>
                                    </li>
                                    <li class="nav-item p-2">
                                        <a class="nav-link" href="#">More</a>
                                    </li>
                                </ul>
                                <form className="d-flex" role="search">
                                    <a href="#" className='nav-link me-3 p-1'>LOGIN/Join</a>
                                    <button class="btn btn-warning" type="submit">Book a stay</button>
                                </form>
                            </div>
                        </div>
                    </nav>
                    {/* {/header end*} */}
                </div>
            </div>
        </>
    )
}

export default Header
