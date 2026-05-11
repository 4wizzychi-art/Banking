import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import Button from './button';



const Socials = () => {
  return (
    <div className='container my-5'>
<div className='row d-flex align-items-center text-center justify-content-between'>
    <div className='col-md-5 d-flex gap-2'>
<p style={{
    fontFamily: "Poppins, sans-serif",
fontWeight: "400",
fontSize: "24px",
lineHeight: "30px",
letterSpacing: "0%",

}}>Follow us on</p>
<FaInstagram style={{
    borderRadius:"50%",
    padding:"5px",
    fontSize:"28px",
    backgroundColor:"#1C9FF3",
    color:"white"
}}/>
<FaFacebookF style={{
    borderRadius:"50%",
    padding:"5px",
    fontSize:"28px",
    backgroundColor:"#1C9FF3",
    color:"white"
}}/>
<RiTwitterXLine style={{
    borderRadius:"50%",
    padding:"5px",
    fontSize:"28px",
    backgroundColor:"#1C9FF3",
    color:"white"
}}/>

    </div>
    <Button
   bg="#1C9FF3"
            padding="9px 38px"
            radius="10px"
            color="white"
            className="col-md-3 border border-0"
  >
Visit our Instagram Page
  </Button>
</div>

    </div>
  )
}

export default Socials