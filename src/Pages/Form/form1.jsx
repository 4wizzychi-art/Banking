import React from 'react'
import Form from '../../components/form'
import { useState } from 'react'
import Button from '../../components/button'
import { Link } from 'react-router-dom'

const Form1 = () => {

const [accountype, setAccounttype] = useState("")

const [selected, setSelected] = useState([]);

const handleChange = (e) => {
  const { value, checked } = e.target;

  setSelected(prev =>
    checked
      ? [...prev, value]            
      : prev.filter(item => item !== value) 
  );
};


  return (
    <div >
<Form 
text={"Opening Form"}
wdth={"10%"}
height={"103vh"}
>
<div>
    <p>Kindly fill in your details to get started. Ensure you<br /> input correct details</p>


  <form>
    <label htmlFor="accountype" className='mb-2 mt-2' style={{
      fontFamily:"Poppins, sans-serif"
    }}>Account Type</label><br/>
    <select id="accountype" value={accountype} onChange={(e) => setAccounttype(e.target.value)} className='rounded-3 px-2' style={{
      width:"300px",
      height:"40px",
      outline:"none",
      
    }}>
      <option className='option1' value="">Savings</option>
      <option className='option1' value="current" >Current</option>
      <option className='option1' value="fixedeposit" >Fixed Deposit </option>
    </select>
<div className='d-flex flex-column gap-2'>
  <p>How did you hear about us?</p>
  
<label>
  <input type="checkbox"
value="Telesales"
onChange={handleChange}
  // disabled={selected.length === 1 && !selected.includes("Telesales")}

/>
Telesales
</label>

<label>
  <input type="checkbox"
value="Word of Mouth"
onChange={handleChange}
  // disabled={selected.length === 1 && !selected.includes("Word of Mouth")}

/>
Word of Mouth
</label>

<label>
  <input type="checkbox"
value="Website/Social Media"
onChange={handleChange}
  // disabled={selected.length === 1 && !selected.includes("Website/Social Media")}

/>
Website/Social Media
</label>

<label>
  <input type="checkbox"
value="Walk-in"
onChange={handleChange}
  // disabled={selected.length === 1 && !selected.includes("")}

/>
Walk-in
</label>

<label className=''>
  <input type="checkbox"
value="Salesperson"
className='gap-3'
onChange={handleChange}
  // disabled={selected.length === 1 && !selected.includes("Salesperson")}

/>
Salesperson
</label>

<label>
  <input type="checkbox"
value="Others"
onChange={handleChange}
  // disabled={selected.length === 1 && !selected.includes("Others")}

/>
Others(Specify)

</label>
</div>

  </form>



</div>
<div className='d-flex justify-content-end mt-3'>
            <Button
   bg="#1C9FF3"
            padding="9px"
            radius="10px"
            color="white"
            className="border border-0 d-flex align-items-end mt-4 me-3 mb-3 "
                width="150px"
>
<Link to="/form2" style={{textDecoration:"none", color:"white"}}>Next</Link>
  </Button>
</div>

</Form>
 

    </div>
  )
}

export default Form1