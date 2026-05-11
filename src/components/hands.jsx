import React from 'react'
import hands from '../img/hands.png'
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple } from "react-icons/fa";
import Button from './button';
import id from "../img/pecan-id.png"

const Hands = () => {
  return (
    <div className='container'>
<div className='row d-flex justify-content-between align-items-center '>
<img src={hands} alt="image" className='img-fluid col-md-6' />
<div className='d-flex gap-2 flex-column col-md-6'>
<p style={{
    fontFamily: "  Poppins, sans-serif",
fontWeight: "500",
fontSize: "32px",
lineHeight: "30px",
letterSpacing: "0%"

}}> Download mypecanbank App</p>
<div className='d-flex gap-4 align-items-center'>
<div className='d-flex flex-column gap-2'> 
    <Button 
  bg="black"
  padding="8px 15px"
  
  radius="10px"
  className="border border-0"
>
  <div className="m-0 p-0 d-flex gap-3 justify-content-center align-items-center">
    <IoLogoGooglePlaystore style={{ color:"white", fontSize:"16px" }} />
   <div className='text-start'>
     <p className="m-0 p-0 " style={{ color:"white", fontSize:"7px" }}>
      GET IT ON
    </p>
     <p className='m-0 p-0' style={{ color:"white",  fontSize:"9px", fontWeight:"600" }}>Google Play</p>
   </div>
  </div>
</Button>
<Button 
  bg="black"
  padding="8px 15px"
  
  radius="10px"
  className="border border-0"
>
  <div className="m-0 p-0 d-flex gap-3 justify-content-center align-items-center">
    <FaApple style={{ color:"white", fontSize:"16px" }} />
   <div className="text-start">
     <p className="m-0 p-0 text-start" style={{ color:"white", fontSize:"7px" }}>
     Download on the
    </p>
     <p className='m-0 p-0' style={{ color:"white",  fontSize:"9px", fontWeight:"600" }}>App Store</p>
   </div>
  </div>
</Button>
</div>

<img src={id} alt="image" />
</div>
</div>
</div>

 </div>
  )
}

export default Hands