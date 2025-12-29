import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Allproducts from "./pages/Allproducts";
import Contact from "./pages/Contact";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <BrowserRouter>
     <CartProvider>
      <Navbar />
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/Allproducts" element={<Allproducts />} />
        <Route path="/Contact" element={<Contact />} />
        
      </Routes>
      </CartProvider>
      
    </BrowserRouter>
  );
}

export default App;
