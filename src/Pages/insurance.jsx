import React from 'react'
import doc from "../img/sthetoscope.png"
import Button from '../components/button'
import Header from '../components/header'
import logo from "../img/blue logo.svg"
import fam from "../img/family.png"
import doc1 from "../img/doctor.png"
import Pecan from '../components/pecan'
import IOS from '../components/ios'
import Savings from '../components/savings'
import Footer from '../components/footer'


const Insurance = () => {
  return (
    <div>
<Header bg="#1C9FF3"
  logo={logo}
  btnBg="#fff"
  btnColor="#1C9FF3"
       btnPadding="9px 43px"
  btnRadius="10px" 
 navColor="#FFFFFF"
/>
  <div style={{
  backgroundColor:"#1C9FF3",
  height: "64vh",
    maxHeight: "600px",
    minHeight: "320px",
  
}} className='debit-bg'>
<div className='container'>
    <div className='row d-flex justify-content-between gap-4 py-4'>
<div className='col-md-6 d-flex flex-column '  >
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "30px",
        lineHeight: "40px",
        color:"white",
        letterSpacing: "0%"
            }}>Health insurance plans everyday people can swear by</p>
<p className='text-white' style={{
  fontSize:"12px"
}}>Enjoy access to basic health insurance cover without paying through the nose. Our paid micro-insurance plans ensure you gain access to quality healthcare through your phone or at hospitals nationwide, if you ever need to.</p>
               <Button
   bg="white"
            padding="7px 20px"
            radius="10px"
            color="#1C9FF3"
    width="200px"
            className="border border-0 mb-3"
            >
Get Started Now
  </Button>
</div>
<img src={doc} alt="image" className='head-img  col-md-5 img-fluid pb-5 mb-5' style={{
 paddingTop:"40px",
 height:"560px",
 width:"500px"
}}/>
  </div>

</div>
</div>
<IOS>
 
  <div className='row d-flex justify-content-between align-items-center mt-5 pt-5' style={{
    // marginTop:"370px"
  }}>
     <img src={fam} alt="" className='mt-5 pt-5 col-md-6 img-fluid' />
    <div className='d-flex flex-column gap-3 col-md-5'>
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>Small premiums, big benefits</p>
            <p> The sweetest part is you don’t need any additional registration or paperwork. Simply choose from three levels of cover — basic, standard and premium — and we’ve got you covered.</p>
    </div>
  </div>
</IOS>
<Pecan>
<div className='row d-flex justify-content-between align-items-center my-5'>
    <div className='d-flex flex-column gap-3 col-md-6'>
    <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
    
        letterSpacing: "0%"
            }}> Quality medical care at<br /> your fingertips</p>
            <p>Speak with a medical professional without the hassle of hospital queues, our plans offer you 14-hour daily telemedicine services so that you can get the medical aid you need anywhere, anytime.</p>
  </div>
  <img src={doc1} alt="image" className='col-md-5 img-fluid'/>
</div>

</Pecan>
<Savings saveP={<>Sign up to open<br />  a savings<br /> account</>}/>
<Footer/>
    </div>
  )
}

export default Insurance