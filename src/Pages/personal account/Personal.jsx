import React from 'react'
import "./personal.css"
import Header from '../../components/header'
import logo from "../../img/blue logo.svg"
import phone from "../../img/mobile phone.png"
import pecan from "../../img/man pecan.png"
import pecan2 from "../../img/woman pecan.png"
import globe from "../../img/map.png"


import Button from '../../components/button'
import IOS from '../../components/ios'
import Pecan from '../../components/pecan'
import FAQ from '../../components/FAQ'
import Savings from '../../components/savings'
import Footer from '../../components/footer'

const Personal = () => {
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
<IOS>
    <div className='row d-flex justify-content-between align-items-center'>
        <img src={phone} alt="image" className='col-md-6 img-fluid'/>
        <div className='col-md-6 d-flex flex-column gap-3'>
            <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>Make the most out <br />of your money
            </p>
            <p className='story-p'>Open a quick savings account with just your phone number. Download the Pecan App to start spending and saving with Pecan.</p>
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
            </div>
</IOS>
<Pecan>
  <div className='row d-flex justify-content-between align-items-center'>
    <div className='d-flex flex-column gap-3 col-md-5'>
      <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>Instant account <br />opening</p>
      <p className='story-p'>You will gain full access to your account and in no time, you will be able to spend, save and receive money from anywhere in Nigeria using your account number.</p>
    </div>
    <img src={pecan} alt="image" className='img-fluid col-md-5'/>
  </div>
</Pecan>
<IOS>
  <div className='row d-flex justify-content-between align-items-center py-5 my-5'>
    <img src={pecan2} alt="image" className='img-fluid col-md-5'/>
    <div className='d-flex flex-column gap-3 col-md-5'>
        <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>Branchless,<br/>
so no delay</p>
<p className='story-p'>With our USSD code *#7006*17# and our mobile app, you will get your digital account number so fast, no walk-ins and no phone calls needed.</p>
      </div>
  </div>
</IOS>
<IOS>

  <div className='row d-flex justify-content-between align-items-center'>
      <img src={globe} alt="image"  className='col-md-6 py-5 img-fluid' style={{
    backgroundColor:"#1C9FF3"
  }}/>
  <div className='col-md-5 d-flex flex-column gap-3'>
<p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"
            }}>Perfect for Nigerians in<br /> Nigeria and diaspora</p>
<p className='story-p'>We have specially made our savings product for you, no matter where you belong, whether you’re banked, underbanked or overbanked. You can open an account with us if you live anywhere in the 36 states in Nigeria — or abroad.</p>
  </div>
  </div>
</IOS>
<div id="faq">
  <FAQ />
  </div>

<Savings saveP={<>Sign up to open<br />  a savings<br /> account</>}/>
<Footer />
    </div>
  )
}

export default Personal