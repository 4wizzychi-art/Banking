import React from 'react'
import play from "../img/Vector.png"
import rarrow from "../img/sidearrow.png"
import rarrow2 from "../img/sidearrow2.png"
import frame from "../img/frame.png" 


const Vidpack = () => {
  return (
<div className='container'>
     <div className='row d-flex justify-content-between  align-items-center'>
    <p className='vid-p col-md-5'>What people<br />
are saying<br />
about us</p>
       <div className='col-md-7 d-flex  align-items-center '>
        {/* <img src={frame} alt="image" className='vid-frame position-relative start-50 ' style={{
    color:"#F4F4F4",
    zIndex:"-10",
    width:"00px",
    height:"450px",
    right:"150px"
}}/> */}
<div className='vid-bg position-relative' style={{
  
}}>

    <img src={play} alt="image" className="position-absolute top-50 start-50 translate-middle
    d-flex justify-content-center align-items-center" />

<div className='d-flex gap-2 bottom-0 end-0 position-absolute me-3 mb-2'>
    <img src={rarrow} alt="image" />
        <img src={rarrow2} alt="image" />

</div>
</div>


    </div>
 </div>
</div>
  )
}

export default Vidpack