import React from 'react'
import { Col, Row } from 'react-bootstrap'
import step1 from "../img/step 1.png"
import step2 from "../img/step 2.png"
import step3 from "../img/step 3.png"
import step4 from "../img/step 4.png"

const Steps = () => {
  return (
    <div className='container'>

        <Row className='d-flex justify-content-between '>
    <Col md={3}>
    <div className='d-flex flex-column align-items-center gap-1 mb-2 text-center'>
        <p>Step</p>
        <img src={step1} alt="image" />
        <p>Click the button below to download the app and register with just your phone number.</p>
    </div>
    </Col>

<Col md={1}>
<hr  className='mt-3'/>
    </Col>

       <Col md={2}>
    <div className='d-flex flex-column align-items-center gap-1 mb-2 text-center'>
        <p>Step</p>
        <img src={step2} alt="image" />
        <p>We’ll send a verification code for you to enter on the app.</p>
    </div>
    </Col>
    <Col md={1}>
<hr  className='ps-3'/>
    </Col>
          <Col md={2}>
    <div className='d-flex flex-column align-items-center gap-1 mb-2 text-center'>
        <p>Step</p>
        <img src={step3} alt="image" />
        <p>Create an account by telling us a bit about yourself: your name, email address and your BVN.</p>
    </div>
    </Col>
    <Col md={1}>
<hr  className='ps-3'/>
    </Col>
          <Col md={2}>
    <div className='d-flex flex-column align-items-center gap-1 mb-2 text-center'>
        <p>Step</p>
        <img src={step4} alt="image" />
        <p>Finally, record a quick selfie video and take a photo of your ID so we can verify everything. And that’s it!</p>
    </div>
    </Col>
</Row>
    </div>
  )
}

export default Steps