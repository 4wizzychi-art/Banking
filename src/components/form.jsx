import React, { Children } from 'react'
import form from '../img/form-img.png'
import symbol from "../img/logo-symbol.png"
import logo from "../img/form-logo.png"

const Form = ({children,wdth,text,height}) => {
  return (
<div className='container-fluid m-0 p-0 overflow-hidden'>
      <div className='row'>
<div className='col-md-5 form-pt-1 d-flex align-items-end'  style={{
  height:height
}}>
  <div className='container d-flex align-items-center position-fixed mb-3 ' >
      <p className='text-white pe-5 me-5'>Our name may have changed,<br />
but our goal remains the same</p>
    <img src={symbol} alt="image" className='img-fluid ms-5 ps-5 pb-2' />
  </div>
</div>

<div className='col-md-7 position-relative'>

  <div
    className=' rounded-4 position-absolute start-0'
    style={{
      zIndex: 1,
      width: "100%",
        height:0,

   borderWidth: "2px",
  borderStyle: "solid",
  borderColor: "#0000001A",
    }}
  />

  <div
  className="rounded-4 position-absolute top-0 start-0"
style={{
  width:wdth,
  height:0,
  borderWidth: "2px",
  borderStyle: "solid",
  borderColor: "#1C9FF3",
  zIndex: 10
}}

  />

  <div className='position-relative mt-4'>
<div className='container '>
  <div>
      <img src={logo} alt="image" className='img-fluid mt-2' />

</div>


<div className='mt-5 '>
<p style={{
  fontFamily: "Poppins",
  fontWeight: 500,
  fontSize: "20px",
  lineHeight: "25px",
  letterSpacing: "0%",
}}>{text}</p>
<div>
  {children}
</div>
  </div>
</div>

</div>
</div>


</div>
</div>

   

  )
}

export default Form