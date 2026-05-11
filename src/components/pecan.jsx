import React from 'react'

const Pecan = ({children,bg,height}) => {

 
  return (
 <div 
  style={{
backgroundColor:bg,
height:height,
// marginTop:"40px",
// paddingTop:"70px"
 }}>
<div className='container'>
{children}

    </div>
    </div>
  )
}

export default Pecan