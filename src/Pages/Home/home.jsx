import React from 'react'
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple } from "react-icons/fa";
import headerlogo from "../../img/header icon.svg"
import QR from "../../img/qr code.png";
import phone from "../../img/header-phone.png";
import ios from "../../img/ios.png";
import pecan from "../../img/pecan.png";
import glasses from "../../img/financeglass.png";
import safety from "../../img/safety.png";


import Header from '../../components/header';
import Hero from '../../components/hero';
import Button from '../../components/button';
import IOS from '../../components/ios'
import Pecan from '../../components/pecan';
import Carding from '../../components/carding';
import { Card, CardBody, CardTitle } from 'react-bootstrap';
import Fullcard from '../../components/fullcard';
import Vidpack from '../../components/vidpack';
import Signup from '../../components/signup';
import Socials from '../../components/socials';
import Footer from '../../components/footer';

const Home = () => {
  return (
<div>

       <Header logo={headerlogo}
       btnBg="#1C9FF3"
       btnColor="white"
       btnPadding="9px 43px"
       btnRadius="10px"
       navColor="#808081"
     color="white"
       />
   <Hero>
    <div className='mt-4 row d-flex justify-content-between gap-3 align-items-center'>
<div className='col-md-5 d-flex flex-column gap-1'>
 <div className='d-flex flex-column m-0 p-0 gap-0'>
   <p style={{fontSize:"50px",fontWeight:"bold", letterSpacing:"0%" ,lineHeight:"40px"}}>Value your </p>
  <p style={{fontSize:"50px",fontWeight:"bold", letterSpacing:"0%" ,lineHeight:"40px"}}> Money</p>
 </div>
  <p style={{fontSize:"14px"}}>Experience banking like never before. Spend, save, invest and control your money right from your phone. Open a free account with your phone number in just 2 minutes.</p>
<div className='d-flex flex-column gap-4'>
    <Button
   bg="#1C9FF3"
            padding="9px 38px"
            radius="10px"
            color="white"
            className="border border-0 w-75"
  >
Open A Pecan Account
  </Button>

  <div className='d-flex gap-2'>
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

<div className='d-flex m-0 p-0 gap-2 align-items-center '>
<img src={QR} alt="image" className='img-fluid' />
<div className='d-flex flex-column text-start m-0 p-0 '>
  <p className='qr-para m-0 p-0'>Scan & Download<br />
 mypecan bank App</p>
</div>
</div>
  </div>
</div>


  
</div>
<div className='col-md-6'>
<img src={phone} alt="image" className='img-fluid'/>
</div>
    </div>
   </Hero>

<IOS bg="#E1F1FF">
<div 
style={{
 marginTop:"40px",
 paddingTop:"50px"

}}
>
  <div className= 'row d-flex align-items-center justify-content-between gap-3'>
    <div className='col-md-5'>
<img src={ios}alt="image" className='img-fluid'/>
</div>
<div className='col-md-6 d-flex flex-column gap-3'>
  <div className='d-flex flex-column m-0 p-0'>
    <p className='ios-branch m-0 p-0'>No branch</p>
    <p className='ios-branch m-0 p-0'>No problem</p>

  </div>
  <p>Everything you can do in a branch all on your phone. Transfer funds, apply for a debit card and get instant notification whenever you spend or receive money, no detail left behind.</p>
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
</div>

</IOS>
<Pecan bg="#F4F4F4">
<div className='row d-flex align-items-center justify-content-between gap-4'>
 <div className='col-md-6 d-flex flex-column gap-3'>
   <div className='d-flex flex-column m-0 p-0'>
    <p className='ios-branch m-0 p-0'>Make Better</p>
    <p className='ios-branch m-0 p-0'>money moves</p>

  </div>
  <p>Settle bills and buy airtime to unlock exclusive rewards, set budgets for everyday things like data, food and more or stash money to enjoy up to 15% interest rates on your savings.</p>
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
 <div className='col-md-5'>
  <img src={pecan} alt="image" className='img-fluid' />
 </div>
</div>
</Pecan>
<IOS bg="#E1F1FF">
<div 
style={{
 marginTop:"40px",
 paddingTop:"50px"

}}
>
  <div className= 'row d-flex align-items-center justify-content-between gap-3'>
    <div className='col-md-5'>
<img src={glasses}alt="image" className='img-fluid'/>
</div>
<div className='col-md-6 d-flex flex-column gap-3'>
  <div className='d-flex flex-column m-0 p-0'>
    <p className='ios-branch m-0 p-0'>Unlock financial</p>
    <p className='ios-branch m-0 p-0'>prosperity</p>

  </div>
  <p>Get better at making, spending and stashing money with our financial literacy program which shows you how to have a better relationship with your finances.</p>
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
</div>

</IOS>
<Pecan >
<div className='row d-flex align-items-center justify-content-between gap-4'>
 <div className='col-md-6 d-flex flex-column gap-3'>
   <div className='d-flex flex-column m-0 p-0'>
    <p className='ios-branch m-0 p-0'>Safety nets you can</p>
    <p className='ios-branch m-0 p-0'>always count on</p>

  </div>
  <p>Our savings account comes with short-term overdraft that gets you ready for the unexpected. Say bye bye to the days of paying medical bills out of your pocket, with our embedded micro-insurance plans you can now enjoy access to very affordable healthcare cover all year long. No document or additional paperwork required.</p>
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
 <div className='col-md-5'>
  <img src={safety} alt="image" className='img-fluid' />
 </div>
</div>
</Pecan>
<div className='d-flex flex-column py-5'>

<div className='container'>
  <p className='text-start'
 style={{
fontSize:"48px",
fontWeight:"600",
maxWidth:"349px",
width:"100%"
}}>Everything you
can enjoy with
Pecan</p>
</div>
 <Fullcard />
</div> 
<Vidpack />
<Signup />
<Socials />
<Footer />
</div>

  )
}

export default Home