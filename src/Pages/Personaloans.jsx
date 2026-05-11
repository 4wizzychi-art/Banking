import React from 'react'
import Header from '../components/header'
import Button from '../components/button'
import ml from "../img/suprised lady.png"

const Personaloans = () => {
  return (
    <div>
<Header bg="#1C9FF3"
  logo={logo}
  btnBg="#fff"
  btnColor="#1C9FF3"
       btnPadding="9px 43px"
  btnRadius="10px" 
 navColor="#FFFFFF"
 color="white"
/>

  <div style={{
  backgroundColor:"#1C9FF3",
  height: "66vh",
    maxHeight: "600px",
    minHeight: "320px",
  
}} className='debit-bg'>
<div className='container'>
    <div className='row d-flex justify-content-between gap-4 py-4'>
<div className='col-md-6 d-flex flex-column gap-1'>
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "30px",
        lineHeight: "40px",
        color:"white",
        letterSpacing: "0%"
            }}>Take care of your<br /> needs conveniently</p>
<p className='text-white'>Our personal and business loans can help you meet sudden needs like travel expenses, staff salaries, medical bills, take care of a major purchase like buying a new or used car and pay back at your own pace.</p>
               <Button
   bg="white"
            padding="9px 38px"
            radius="10px"
            color="#1C9FF3"
    width="200px"
            className="border border-0"
            >
Get Started Now
  </Button>
</div>
<img src={ml} alt="image" className='head-img col-md-5 img-fluid' style={{
  height:"550px"
}} />
  </div>

</div>
</div>



    </div>
  )
}

export default Personaloans