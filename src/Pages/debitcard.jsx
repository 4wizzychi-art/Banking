import React from 'react'
import logo from "../img/blue logo.svg"
import Header from '../components/header'
import Pecan from '../components/pecan'
import Button from '../components/button'
import atm from "../img/card.png"
import IOS from '../components/ios'
import mother from "../img/mother2.png"
import atmlock from "../img/cardlock.png"
import Savings from '../components/savings'
import Footer from '../components/footer'

const Debitcard = () => {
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
  height: "55vh",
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
            }}>Cards that work<br />
everywhere, anytime</p>
<p className='text-white'>Our cards are not only aesthetically pleasing; they are also efficient. Order a physical Pecan debit card and we’ll deliver to you quickly or start spending straightaway with your virtual card.</p>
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
<img src={atm} alt="image" className='head-img col-md-5 img-fluid' style={{

}} />
  </div>

</div>
</div>

<IOS>
 
  <div className='row d-flex justify-content-between align-items-center mt-5 pt-5' style={{
    // marginTop:"250px"
  }}>
     <img src={mother} alt="" className='col-md-6 img-fluid' />
    <div className='d-flex flex-column gap-3 col-md-5'>
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>Spend money anywhere, anytime</p>
            <p> Our Verve, Visa and Mastercards give you a variety of options so that you can make payment online and offline and withdraw from thousands of ATMs nationwide without fuss.</p>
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
            }}> Block and unblock <br />card on the go</p>
            <p>Not sure where you dropped your card? Secure your money by blocking the card in-app and unblocking it when you eventually find it. You can also request a new card with just a tap.</p>
  </div>
  <img src={atmlock} alt="image" className='col-md-5 img-fluid'/>
</div>

</Pecan>
<Savings saveP={<>Sign up for a<br /> prepaid debit<br /> card account</>} />
<Footer />
    </div>
  )
}

export default Debitcard