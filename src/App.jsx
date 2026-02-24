import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom"
import Product from "./components/Product"
import Home from "./components/Home"
import Login from "./components/Login"
import Cart from "./components/Cart"
import Product1 from "./components/Product1"
import Signup from "./components/Signup"
import Admin from "./components/Admin"
// import Footer from "./components/Footer"
import { createContext,useEffect, useState } from "react"
export const DateContext = createContext();
function App(){
   return(
    <>
    <HashRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/Cart" element={<Cart/>}/>
      <Route path="/product1" element={<Product1/>}/>
      <Route path="/Signup" element={<Signup/>}/>
      <Route path="/admin" element={<Admin/>}/>
    </Routes>
    </HashRouter>
    </>
    )
  
}
export default App