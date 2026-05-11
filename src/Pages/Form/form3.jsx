import React from 'react'
import Form from '../../components/form'
import { Link } from 'react-router-dom'
import Button from '../../components/button'

const Form3 = () => {
  return (
    <div>
     <Form
        text={"Others Bank Details"}
wdth={"30%"}
height={"100vh"}
>
<div className='d-flex flex-column gap-4 mt-4'>
<div className='row '>
<div className='col-md-6'>
    <label for="bank">Bank Name</label><br /> 
<select name="bank" id="bank" required  className='rounded-3 py-1 px-1' style={{
  outline:"none",
  borderColor:"#00000026",
  width:"300px"
}}>
  <option value="">Choose</option>

  <option value="Access Bank">Access Bank</option>
  <option value="Citibank Nigeria">Citibank Nigeria</option>
  <option value="Ecobank Nigeria">Ecobank Nigeria</option>
  <option value="Fidelity Bank">Fidelity Bank</option>
  <option value="First Bank">First Bank of Nigeria</option>
  <option value="First City Monument Bank">First City Monument Bank (FCMB)</option>
  <option value="Globus Bank">Globus Bank</option>
  <option value="Guaranty Trust Bank">Guaranty Trust Bank (GTBank)</option>
  <option value="Heritage Bank">Heritage Bank</option>
  <option value="Keystone Bank">Keystone Bank</option>
  <option value="Lotus Bank">Lotus Bank</option>
  <option value="Polaris Bank">Polaris Bank</option>
  <option value="Providus Bank">Providus Bank</option>
  <option value="Stanbic IBTC">Stanbic IBTC Bank</option>
  <option value="Standard Chartered">Standard Chartered Bank Nigeria</option>
  <option value="Sterling Bank">Sterling Bank</option>
  <option value="SunTrust Bank">SunTrust Bank</option>
  <option value="Titan Trust Bank">Titan Trust Bank</option>
  <option value="Union Bank">Union Bank of Nigeria</option>
  <option value="United Bank for Africa">United Bank for Africa (UBA)</option>
  <option value="Unity Bank">Unity Bank</option>
  <option value="Wema Bank">Wema Bank</option>
  <option value="Zenith Bank">Zenith Bank</option>
</select>

</div>

<label className='col-md-6'>
  Account Number<br />
    <input type='number'
  name='surname'
  className='rounded-3 py-1 px-1'
style={{
  outline:"none",
  borderColor:"#00000026",
  width:"300px"
}}
/>
</label>

</div>
<div className='row d-flex justify-content-between'>
<label className='col-md-6'>
  Account Name<br />
    <input type='text'
  name='surname'
  className='rounded-3 py-1 px-1'
style={{
  outline:"none",
  borderColor:"#00000026",
  width:"300px"
}}
/>
</label>
    
    <label className='col-md-6'>
  Bank Verification Number (BVN)<br />
    <input type='number'
  name='surname'
  className='rounded-3 py-1 px-1'
style={{
  outline:"none",
  borderColor:"#00000026",
  width:"300px"
}}
/>
</label>
</div>

</div>
<div className='bottom-0 position-relative'>
    <div className='d-flex container-fluid justify-content-between mt-5 pt-5 pe-5 '>
              <Button
  //  bg="white"
            padding="9px"
            radius="10px"
            color="black"
            className="border border-0 d-flex align-items-end mt-4 me-3 mb-3 "
                width="150px"
>
<Link to="/form2" style={{textDecoration:"none", color:"white"}}>Back</Link>
  </Button>
            <Button
   bg="#1C9FF3"
            padding="9px"
            radius="10px"
            color="white"
            className="border border-0 d-flex align-items-end mt-4 me-3 mb-3 "
                width="150px"
>
<Link to="/form4" style={{textDecoration:"none", color:"white"}}>Next</Link>
  </Button>
</div>
</div>
     </Form>

    </div>
  )
}

export default Form3