
import { createRoot } from 'react-dom/client'
import './index.css'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import App from './App.jsx'
import NavBar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { Link } from "react-router-dom";
import SignupPage from './Signup/SignupPage.jsx'
import About from './About/About.jsx'
import Products from './Products/Products.jsx'
import Pricing from './Pricing/Pricing.jsx'
import Support from './Support/SupportPage.jsx'
import NotFound from './NotFound.jsx'
import ReactDOM from 'react-dom/client'

import 'react-toastify'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <NavBar/>
  <Routes>
    <Route path='/' element ={<App/>}/>
    <Route path='/Signup' element ={<SignupPage/>}/>
    <Route path='/About' element ={<About/>}/>
    <Route path='/Products' element ={<Products/>}/>
    <Route path='/Pricing' element ={<Pricing/>}/>
    <Route path='/Support' element ={<Support/>}/>
    <Route path='*' element ={<NotFound/>}/>
       
  </Routes>
  <Footer/>

  </BrowserRouter>

)
