import React from 'react'
import { Col, Row } from 'react-bootstrap'
import logo from "../img/Pecan Logo 2.png"
import cbn from "../img/Central_Bank_of_Nigeria_logo.png"
import ndic from "../img/ndic.png"
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { Link } from 'react-router-dom';
import {HashLink, Hashlink} from "react-router-hash-link"



const Footer = () => {
  return (
    <div className='pt-5' style={{
        backgroundColor:"#E5E6E7E5"
    }}>
<div className='container d-flex flex-column'>
<Row className='d-flex justify-content-between gap-3 pb-4'>
    <Col md={4}>
    <img src={logo} alt="image" /></Col>
      <Col>
      <div className='d-flex flex-column gap-2'>
        <p style={{fontSize:"16px",color:"#1C9FF3"}}>Products</p>
        <p style={{fontSize:"14px"}}>Personal Accounts<br /><span style={{color:"#32a2e7ff",fontSize:"12px"}}>(Available in Beta)</span></p>
        <p style={{fontSize:"14px"}}>Business Accounts<br /><span style={{color:"#32a2e7ff",fontSize:"12px"}}>(Coming Soon)</span></p>
      </div>
      </Col>
      <Col>
      <div className='d-flex flex-column gap-2'>
        <p style={{fontSize:"16px",color:"#1C9FF3"}}>Features</p>
<p>        <Link style={{fontSize:"14px",textDecoration:"none",color:"black"}} to="/debitcard" >Debit card</Link>
</p>
        <p><Link style={{fontSize:"14px",textDecoration:"none",color:"black"}} to="/insurance">Insurance</Link></p>
        <p> <Link style={{fontSize:"14px",textDecoration:"none",color:"black"}} to="/overdraft" >Overdraft</Link></p>
        <p style={{fontSize:"14px"}}>Budgeting</p>
      </div>
      </Col>
      <Col>
      <div className='d-flex flex-column gap-2'>
<p style={{fontSize:"16px",color:"#1C9FF3"}}>Company</p>
<p><Link to="/about" style={{fontSize:"14px",textDecoration:"none",color:"black" }}>About us</Link></p>
<p style={{fontSize:"14px"}}>Blog</p>
<p style={{fontSize:"14px"}}>Partners</p>
<p style={{fontSize:"14px"}}>Media</p>
<p style={{fontSize:"14px"}}>Careers</p>

      </div>
      </Col>
      <Col>
      <div className='d-flex flex-column gap-2'> 
        <p style={{fontSize:"16px",color:"#1C9FF3"}}>Help</p>
          <p><Link to="/contact" style={{fontSize:"14px",textDecoration:"none",color:"black"}}>Get in touch</Link></p>
            <p><HashLink smooth to="#faq" style={{fontSize:"14px",textDecoration:"none",color:"black"}}>Common questions</HashLink></p>
              <p style={{fontSize:"14px"}}>Antifraud</p>
        </div>
        </Col>
      <Col>
      <div className='d-flex flex-column gap-2'>
        <p style={{fontSize:"16px",color:"#1C9FF3"}}>Legal</p>  
        <p style={{fontSize:"14px"}}>Terms of Use</p>
        <p style={{fontSize:"14px"}}>Private Policy</p>
      </div>
      </Col>

</Row>
<div className='row pt-3 d-flex  justify-content-between'>
    <div className='col-md-6'>
        <p style={{fontSize:"12px"}}>My Pecan Bank or “Pecan” is a digital bank powered by Pecantrust Microfinance Bank (RC: 1XXXXX), duly licensed by the Central Bank of Nigeria (CBN) and the NDIC.</p>
        <p style={{fontSize:"12px"}}>The content on this website does not constitute a complete description of Pecan Bank’s offerings and services. By using this website, you accept our Terms of Use and Privacy Policy.</p>
        <p style={{fontSize:"12px"}}>Google Play and the Google Play logo are trademarks of Google LLC. Apple, the Apple logo, and iPhone are trademarks of Apple Inc. registered in the U.S.</p>
    </div>
  <div className='d-flex align-items-center gap-1 col-md-2 '>
      <img src={cbn} alt="image" className='img-fluid' style={{
      width:"36px",height:"48px"
      }} />
      <img src={ndic} alt="" className='img-fluid' style={{
           width:"132px",height:"52px"
      }} />
  </div>
</div>

<div className='d-flex flex-column align-items-center mt-5'>
    <p className='text-center'>© 2023 Pecan Digital Bank. All rights reserved.</p>
    <div className='d-flex gap-3 pb-3'>
<FaInstagram style={{
    fontSize:"24px",
    borderRadius:"50%",
padding:"4px",
backgroundColor:"#1C9FF3",
color:"#DAFD83"
}} />
<FaFacebookF style={{
    fontSize:"24px",
    borderRadius:"50%",
padding:"4px",
backgroundColor:"#1C9FF3",
color:"#DAFD83"

}} />
<FaTwitter style={{
    fontSize:"24px",
    borderRadius:"50%",
padding:"4px",
backgroundColor:"#1C9FF3",
color:"#DAFD83"

}} />

    </div>
</div>
</div>
    </div>
  )
}

export default Footer