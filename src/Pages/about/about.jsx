import React from 'react'
import Header from '../../components/header'
import headerlogo from "../../img/header icon.svg"
import IOS from '../../components/ios'
import lady from "../../img/two ladies.png"
import lady2 from "../../img/three ladies.png"
import mum from "../../img/pexels-askar-abayev-6190858 1.png"

import Pecan from '../../components/pecan'
import Footer from '../../components/footer'

const About = () => {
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
       <IOS bg="#E1F1FF">
    <div className='row d-flex justify-content-between align-items-center'>
        <img src={lady} alt="image" className='col-md-5 img-fluid'/>
        <div className='d-flex flex-column gap-3 col-md-5
        '>
            <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"

            }}>Our Story</p>
            <p className='story-p'>Since 2016, Pecan has operated with the sole purpose of bringing access to quality financial products to unbanked individuals, particularly, women and their small businesses in Nigeria.</p>
            <p className='story-p'>During this period, we introduced hundreds of young and middle-aged unbanked Nigerians to the banking ecosystem, helping them to open and run their first-ever bank accounts. To these freshly-banked people, the financial system is a needlessly complicated one. So, when they think of the hoops they have to endure just to access financial services, they’d rather just sit it out.</p>
        </div>
    </div>
</IOS>
<Pecan>
    <div className='row d-flex justify-content-between align-items-center mt-5 pt-5'>
        <div className='d-flex flex-column gap-3 col-md-5'>
            <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"

            }}>Bringing banking<br />
closer to people</p>
            <p className='story-p'>Every day, our representatives take round-trips to markets, communities and town halls to find new and simpler ways to give people access to banking services: We simplified our compliance processes; trimmed our forms and; broke down banking speak to talk with people in the language they understand.</p>
            <p className='story-p'>We didn’t stop there. We also created culturally relevant savings products and enlightened customers within the unbanked and underbanked segment so that they not only trust us but also have a better relationship with money.</p>
            </div>    
            <img src={lady2} alt="image" className='col-md-5 img-fluid'/> 
    </div>
</Pecan>
<IOS bg="#fff">
    <div className='row d-flex justify-content-between align-items-center py-5 my-5'>
    <img src={mum} alt="image" className='img-fluid col-md-5' /> 
    <div className='row d-flex justify-content-between align-items-center col-md-5'>
        <p style={{
         fontFamily: "Poppins, sans-serif" ,         
         fontWeight:"600",
        fontStyle: "SemiBold",
        fontSize: "36px",
        lineHeight: "40px",
        letterSpacing: "0%"

            }}>Better tidings</p>
        <p className='story-p'> Individuals of various types have joined us on this journey since we started. From the unbanked low income earners opening their first accounts with us to digitally-savvy high-net-worth individuals (HNIs) who love our approach to banking, we are always improving our services to meet the needs of our growing customers.</p>
        <p className='story-p'>Our name may have changed, but our goal remains the same: To provide financial services that improve the overall quality of the lives of our customers, no matter who or where they are.</p>
</div>
</div>
</IOS>
<Footer />
    </div>
  )
}

export default About