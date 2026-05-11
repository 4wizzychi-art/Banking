import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from './Pages/Home/home';
import About from './Pages/about/about';
import Personal from './Pages/personal account/Personal';
import Debitcard from './Pages/debitcard';
import Insurance from './Pages/insurance';
import Overdraft from './Pages/overdraft';
import Form1 from './Pages/Form/form1';
import Form2 from './Pages/Form/form2';
import Contact from './Pages/contact';
import FAQ from './components/FAQ';
import Form3 from './Pages/Form/form3';
import Form4 from './Pages/Form/form4';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/personal' element={<Personal />} />
        <Route path='/debitcard' element={ <Debitcard />} />
        <Route path='/insurance' element={<Insurance />} />
        <Route path='/overdraft' element={<Overdraft />} />
        <Route path="/form" element={<Form1 />} />
        <Route path="/form2" element={<Form2 />} />
        <Route path='/form3' element={<Form3 />} />
        <Route path='/form4' element={<Form4 />} />
<Route path='/contact' element={<Contact />} />
{/* <Route path='/faq' element={<FAQ />} /> */}
      </Routes>
    </Router>
  )
}

export default App
