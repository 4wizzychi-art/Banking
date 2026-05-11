import React from 'react'
import Header from '../components/header'
import headerlogo from "../img/header icon.svg"
import smile from "../img/woman smile.png"
import Button from '../components/button'
import Footer from '../components/footer'

const Contact = () => {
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

      <div className='container'>
         <div className='d-flex flex-column justify-content-center align-items-center gap-0 mt-5 mb-2'>
        <p style={{
            fontFamily:"Poppins,sans-serif",
            fontWeight:"700",
            fontSize:"48px",
            color:"#1C9FF3"
        }}>Contact Us</p>
        <p style={{
            fontFamily:"Poppins,sans-serif",
            fontWeight:"500",
            fontSize:"18px",
            // color:"#1C9FF3"
        }}>Any question or remarks? Just write us a message!</p>
       </div>
<div className='row d-flex justify-content-between align-items-center mt-5 px-3 py-3 mb-5 rounded-4' style={{
    boxShadow:"rgba(0, 0, 0, 0.25) 0px 25px 50px -12px"
}}>
<img src={smile} alt="image" className='img-fluid col-md-5'/>

<form className='container-fluid mx-3 col-md-6 d-flex flex-column gap-5'>
    <div className='row'>
<label  className='col-md-6'  style={{
        color:"#8D8D8D"

    }}>
 Your Name<br />
    <input type="text" name="name" placeholder='' className='' style={{
borderTop:"none",
borderBottom:"2px solid #8D8D8D",
borderRight:"none",
borderLeft:"none",
width:"250px",
outline:"none"

    }} />
</label>
<label  className='col-md-6'  style={{
        color:"#8D8D8D"

    }}>
 Your Name<br />
    <input type="text" name="name" placeholder='' className='' style={{
borderTop:"none",
borderBottom:"2px solid #8D8D8D",
borderRight:"none",
borderLeft:"none",
width:"250px",
outline:"none"

    }} />
</label>
    </div>
    <div className='row'>
        <label  className='col-md-6'  style={{
        color:"#8D8D8D"

    }}>
 Email<br />
    <input type="email" name="name" placeholder='' className='' style={{
borderTop:"none",
borderBottom:"2px solid #8D8D8D",
borderRight:"none",
borderLeft:"none",
width:"250px",
outline:"none"

    }} />
</label>
<label  className='col-md-6'  style={{
        color:"#8D8D8D"

    }}>
Phone Number<br />
    <input type="number" name="name" placeholder='' className='' style={{
borderTop:"none",
borderBottom:"2px solid #8D8D8D",
borderRight:"none",
borderLeft:"none",
width:"250px",
outline:"none"

    }} />
</label>
    </div>
    <textarea placeholder='Write your message....' className='w-100'  style={{
borderTop:"none",
borderBottom:"2px solid #8D8D8D",
borderRight:"none",
borderLeft:"none",
height:"130px",
outline:"none"
    }}>

    </textarea>
<div>
            <Button
   bg="#1C9FF3"
            padding="9px 38px"
            radius="10px"
            color="white"
            width="250px"
            className="border border-0 d-flex justify-content-end"

  >Send Message
  </Button>
</div>

</form>
</div>

<div>
<div>

    
</div>


</div>

      </div>
      <Footer />
    </div>
  )
}

export default Contact