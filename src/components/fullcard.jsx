import React from 'react'

import mobile from "../img/mobile 1.png";
import family from "../img/family 1.png";
import signup from "../img/signup.png";
import handshake from "../img/handshake.png";
import loan from "../img/loan 1.png";
import provider from "../img/provider 1.png";
import mentor from "../img/mentorship 1.png";
import atm from "../img/atm-card 1.png";
import interest  from "../img/interest 1.png";
import no from "../img/no 1.png";
import service from "../img/24-hour-service 1.png";

import { Card, CardBody, CardTitle, Col, Container, Row } from 'react-bootstrap';
import Carding from './carding';

const Fullcard = () => {
const cardful=[
{icon:mobile, text:"Instant Payment Notifications"},
{icon:family,text:"Microinsurance Cover" },
{icon:signup,text:"Seamless Digital Signup" },
{icon:handshake,text:"Instant Settlement"},
{icon:loan,text:"Quick loans"},
{icon:provider,text:"USSD and internet banking"},
{icon:mentor,text:"Financial mentorship/advisory"},
{icon:atm,text:"Functional debit cards"},
{icon:interest, text:"Juicy interest rates"},
{icon:no, text:"No hidden fees"}

]




  return (
    <div className="container py-3 ">
      <div className="row g-2 d-flex  ">
    
{cardful.map((box)=>(

    <div className="col-12 col-md-4 col-lg-3" >
<Carding icon={box.icon}  text={box.text}/>
</div>
))}
<Card className='col-md-6' style={{
padding:"30px",
borderRadius:"20px",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",



}}>
<div className='col-12' style={{
  display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
}}>
  <img src={service} alt="image" />
 <CardBody>
  <CardTitle>No hidden fees</CardTitle>
 </CardBody>
</div>
</Card>
  </div>

</div>


  )
}

export default Fullcard