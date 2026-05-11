import Button from '../components/button';
import React from 'react'
import flower from "../img/flower.png"

const Savings = ({saveP}) => {
  return (
<div className=' container d-flex justify-content-center align-items-center mb-4'>
  <div className='d-flex justify-content-center align-items-center ' style={{
    // width:"520px"
  }}>
    <img src={flower} alt="image" className='img-fluid savings-flower' style={{
    width:"150px",
        height:"300px",

    // marginRight:"320px",
    zIndex:"-10"
  }} />
        <div className='savings-box d-flex flex-column gap-3 justify-content-center align-items-center text-center position-relative'>
    <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>{saveP}</p>
    <p>Join Pecan today to get your physical or virtual debit<br /> card. Download our app to sign up and order your<br/> physical card.</p>
        <Button
   bg="#1C9FF3"
            padding="9px 38px"
            radius="10px"
            color="white"
    width="200px"
            className="border border-0"

        
  >
Get Started Now
  </Button>
    </div>
      <img src={flower} alt="image" className='img-fluid savings-flower' style={{
    width:"150px",
    height:"300px",
    // marginLeft:"320px",
    zIndex:"-10"
  }} />
  </div>
</div>
    
  )
}

export default Savings