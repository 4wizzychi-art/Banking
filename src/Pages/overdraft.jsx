import React from 'react'
import Header from '../components/header'
import Button from '../components/button'
import timer from "../img/timecard.png"
import logo from "../img/blue logo.svg"
import IOS from '../components/ios'
import smile from "../img/smile.png"
import { Col, Row } from 'react-bootstrap'
import Steps from '../components/steps'
import Hands from '../components/hands'
import Footer from '../components/footer'


const Overdraft = () => {
  return (
    <div>
<Header bg="#1C9FF3"
  logo={logo}
  btnBg="#fff"
  btnColor="#1C9FF3"
       btnPadding="9px 43px"
  btnRadius="10px" 
 navColor="#FFFFFF"
 color="#1C9FF3"
/>
 <div style={{
  backgroundColor:"#1C9FF3",
  height: "50vh",
    maxHeight: "600px",
    minHeight: "320px",
  
}} className='debit-bg'>
<div className='container'>
    <div className='row d-flex justify-content-between gap-4 py-4'>
<div className='col-md-6 d-flex flex-column gap-1'  >
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "30px",
        lineHeight: "40px",
        color:"white",
        letterSpacing: "0%"
            }}>Extra cash to meet<br /> your needs</p>
<p className='text-white' style={{
    fontSize:"13px"
}}>Getting a little extra money, when you need it, should never be a problem. Our overdraft product ensures you’re never blind-sided by those extra costs you never saw coming. From flexible repayment options to competitive interest rates, we're here to support you every step of the way.</p>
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
<img src={timer} alt="image" className='head-img col-md-5 img-fluid' />
  </div>

</div>
</div>
<IOS>
 
  <div className='over-draft row d-flex justify-content-between align-items-center mt-5 pt-5' style={{
    // marginTop:"370px"
  }}>
     <img src={smile} alt="image" className='col-md-6 img-fluid pt-5 mt-5' />
    <div className='d-flex flex-column gap-3 col-md-5 pt-5'>
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>How to get a Pecan Overdraft</p>
            <p>When you open and use your Pecan bank account frequently, you may be offered an overdraft automatically or you can apply for an overdraft easily in-app and we will check with a credit agency to ensure that the overdraft is affordable and manageable for you as at the period of your application.</p>
                <Button
   bg="#1C9FF3"
            padding="9px 38px"
            radius="10px"
            color="white"
            className="border border-0 "
                width="200px"

  >
Get started now
  </Button>
    </div>
  </div>
</IOS>
<div className='container'>
 <div className='d-flex flex-column gap-4 mt-5 pt-5'>
       <p style={{
fontWeight: "600",
fontSize: "38px",
lineHeight: "40px",
color:"#1C9FF3",
letterSpacing:"0%"

    }}>Open a Pecan savings account<br /> today and enjoy branch-less<br /> banking at its finest</p>
   
<Steps />
 <Hands />

 </div>
</div>

 <Footer />
</div>
  )
}

export default Overdraft