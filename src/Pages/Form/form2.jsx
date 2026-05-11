import React from 'react'
import Form from '../../components/form'
import { useState } from 'react'
import Button from '../../components/button';
import { Link } from 'react-router-dom';

const Form2 = () => {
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
    <div>
<Form
text={"Personal Details"}
wdth={"20%"}
height={"129vh"}
>
<div className='d-flex flex-column gap-0 mt-4'>
  <p style={{
  fontFamily: "Poppins",
  fontWeight: 500,
  fontSize: "14px",
  lineHeight: "25px",
  letterSpacing: "0%",
}}>Title</p>
  <div className='d-flex gap-3'>
    <label>
      <input type="checkbox"
      value="Mr"
      onChange={handleChange}
      disabled={selected.length === 1 && !selected.includes("Mr")}
      />
      Mr
    </label>
        <label>
      <input type="checkbox"
      value="Mrs"
      onChange={handleChange}
      disabled={selected.length === 1 && !selected.includes("Mrs")}
      />
      Mrs
    </label>
        <label>
      <input type="checkbox"
      value="Miss"
      onChange={handleChange}
      disabled={selected.length === 1 && !selected.includes("Miss")}
      />
      Miss
    </label>
  </div>
</div>

<div className='d-flex flex-column gap-4'>
<div className='d-flex row justify-content-between'>
<label className='col-md-6'>
  Surname<br />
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
  First Name<br />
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

</div>

<div className='d-flex row justify-content-between'>
<label className='col-md-6'>
  Middle Name<br />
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
  Gender<br />
<select style={
  {
    outline:"none",
    width:"300px",
      borderColor:"#00000026",
      height:"35px"

  }}
  className='rounded-3 py-1 px-1'
  >
    <option value="" disabled selected hidden>
Choose
  </option>
<option value="male">Male</option>
<option value="female">Female</option>
<option value="gay">Gay</option>
<option value="lesbian">Lesbian</option>
<option value="others">Others</option>
</select>
</label>

</div>

<div className='d-flex row justify-content-between'>
<label className='col-md-6'>
  Mother's Madien Name<br />
    <input type='text'
  name='mothername'
  className='rounded-3 py-1 px-1'
style={{
  outline:"none",
  borderColor:"#6b636326",
  width:"300px"
}}
/>
</label>

<label className='col-md-6'>
  Date of Birth<br />
 <input type="date"
 placeholder='dd/mm/yr'
 class=""  
 className='rounded-3 py-1 px-1 my-input'
 style={{
  outline:"none",
  borderColor:"#00000026",
    width:"300px",
    height:"35px"
 }}
/>

</label>

</div>

<div className='d-flex row justify-content-between'>

<label className='col-md-6'>
  Marital Status<br />
<select style={
  {
    outline:"none",
    width:"300px",
      borderColor:"#00000026",
      height:"35px"

  }}
  className='rounded-3 py-1 px-1'
  >
    <option value="" disabled selected hidden>
Choose
  </option>
<option value="married">Married</option>
<option value="single">Single</option>
</select>
</label>

<label className='col-md-6'>
  Nationality<br />
    <input type='text'
  name='mothername'
  className='rounded-3 py-1 px-1'
style={{
  outline:"none",
  borderColor:"#6b636326",
  width:"300px"
}}
/>
</label>
</div>
<div className='d-flex row justify-content-between'>
<div className='col-md-6'>
  <label for="state">State of Origin</label><br />
<select name="state" id="state" className='rounded-3 py-1 px-1 ' required style={{
    outline:"none",
  borderColor:"#6b636326",
  width:"300px"
}}>
  <option value="">Choose</option>
  <option value="Abia">Abia</option>
  <option value="Adamawa">Adamawa</option>
  <option value="Akwa Ibom">Akwa Ibom</option>
  <option value="Anambra">Anambra</option>
  <option value="Bauchi">Bauchi</option>
  <option value="Bayelsa">Bayelsa</option>
  <option value="Benue">Benue</option>
  <option value="Borno">Borno</option>
  <option value="Cross River">Cross River</option>
  <option value="Delta">Delta</option>
  <option value="Ebonyi">Ebonyi</option>
  <option value="Edo">Edo</option>
  <option value="Ekiti">Ekiti</option>
  <option value="Enugu">Enugu</option>
  <option value="Gombe">Gombe</option>
  <option value="Imo">Imo</option>
  <option value="Jigawa">Jigawa</option>
  <option value="Kaduna">Kaduna</option>
  <option value="Kano">Kano</option>
  <option value="Katsina">Katsina</option>
  <option value="Kebbi">Kebbi</option>
  <option value="Kogi">Kogi</option>
  <option value="Kwara">Kwara</option>
  <option value="Lagos">Lagos</option>
  <option value="Nasarawa">Nasarawa</option>
  <option value="Niger">Niger</option>
  <option value="Ogun">Ogun</option>
  <option value="Ondo">Ondo</option>
  <option value="Osun">Osun</option>
  <option value="Oyo">Oyo</option>
  <option value="Plateau">Plateau</option>
  <option value="Rivers">Rivers</option>
  <option value="Sokoto">Sokoto</option>
  <option value="Taraba">Taraba</option>
  <option value="Yobe">Yobe</option>
  <option value="Zamfara">Zamfara</option>
  <option value="FCT">Federal Capital Territory (Abuja)</option>
</select>

</div>
<label className='col-md-6'>
  Local Government Area<br />
    <input type='text'
  name='mothername'
  className='rounded-3 py-1 px-1'
style={{
  outline:"none",
  borderColor:"#6b636326",
  width:"300px"
}}
/>
</label>
</div>
<div className='row justify-content-between'>
<div className='col-md-6'>
  <label for="religion">Religion</label><br />
<select name="religion" id="religion" className='rounded-3 py-1 px-1' required style={{
    outline:"none",
  borderColor:"#6b636326",
  width:"300px"
}}>
  <option value="">Choose</option>
  <option value="Christianity">Christianity</option>
  <option value="Islam">Islam</option>
  <option value="Traditional">Traditional Religion</option>
  <option value="Other">Other</option>
</select>
</div>
<div className='col-md-6'>
  <label for="education">Highest Level of Education</label><br />
<select name="education" id="education" className='rounded-3 py-1 px-1' required style={{
    outline:"none",
  borderColor:"#6b636326",
  width:"300px"
}}>
  <option value="">Choose</option>

  <option value="No Formal Education">No Formal Education</option>
  <option value="Primary School Certificate">Primary School Certificate</option>
  <option value="FSLC">First School Leaving Certificate (FSLC)</option>
  <option value="JSS">Junior Secondary School (JSS)</option>
  <option value="SSCE">Senior Secondary School Certificate (SSCE / WAEC / NECO)</option>

  <option value="NCE">NCE (Nigeria Certificate in Education)</option>
  <option value="OND">OND (Ordinary National Diploma)</option>
  <option value="HND">HND (Higher National Diploma)</option>

  <option value="Bachelor">Bachelor’s Degree (B.Sc / B.A / B.Eng)</option>
  <option value="Postgraduate Diploma">Postgraduate Diploma (PGD)</option>
  <option value="Master">Master’s Degree (M.Sc / M.A / MBA)</option>
  <option value="Doctorate">Doctorate (PhD)</option>

  <option value="Other">Others</option>
</select>

</div>

</div>
</div>


<div className='d-flex container-fluid justify-content-between mt-3 pe-5'>
              <Button
  //  bg="white"
            padding="9px"
            radius="10px"
            color="black"
            className="border border-0 d-flex align-items-end mt-4 me-3 mb-3 "
                width="150px"
>
<Link to="/form" style={{textDecoration:"none", color:"white"}}>Back</Link>
  </Button>
            <Button
   bg="#1C9FF3"
            padding="9px"
            radius="10px"
            color="white"
            className="border border-0 d-flex align-items-end mt-4 me-3 mb-3 "
                width="150px"
>
<Link to="/form3" style={{textDecoration:"none", color:"white"}}>Next</Link>
  </Button>
</div>
</Form>

    </div>
  )
}

export default Form2