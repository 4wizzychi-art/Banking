import React from 'react'
import Button from './button'
import flower from "../img/Symbols.png"
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <div className='container d-flex align-items-center mt-5'>
<div className='row d-flex align-items-center justify-content-between px-5 mb-4'
>
<p className='signup-p col-md-5 '>Sign up to open a savings account perfect for your everyday money needs</p>
<div className='d-flex col-md-5 align-items-center  position-relative'>
    <div className='flower d-flex flex-column gap-2 pt-4 '>
            <p className='signup-p2'>
        Join Pecan today to get your physical or virtual debit card. Download our app to sign up and order your physical card.
    </p>

        <Button
       bg="#1C9FF3"
                padding="9px 38px"
                radius="10px"
                color="white"
                width={"200px"}
                className="border border-0"
      >
<Link to="/form" style={{textDecoration:"none", color:"white"}}>Get Started Now</Link>
      </Button>
    </div>

</div>
</div>

    </div>
  )
}

export default Signup