import React from 'react'
import  ReactDOM from 'react-dom/client'
import {BrowserRouter} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import  "bootstrap/dist/css/bootstrap.min.css";
import Footer from './Footer.jsx';
import Todo from './todo.jsx';
import New2 from "./new2.jsx";



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <BrowserRouter>
    <div className='Maindiv'>
      <New2/>
      <div className='Maindiv1'>
      <Todo />
      <App />
      
      </div>
      <Footer />
      
      </div>
      
   
  </BrowserRouter>
  </React.StrictMode>
 
 
)
