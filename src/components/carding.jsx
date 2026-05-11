import React from 'react'
import {Card, CardBody, CardTitle} from "react-bootstrap"


const Carding = ({icon,text}) => {
  return (
 <Card style={{
padding:"30px",
borderRadius:"20px",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",

height:"273px",
}}>
<div style={{
    display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
}}>
        <img src={icon} alt="" className='img-fluid ' style={{

        fontSize:"50px"
    }}/>

<CardBody>
    <CardTitle className='text-center'>{text}</CardTitle>
</CardBody>
</div>

</Card>
)
}

export default Carding