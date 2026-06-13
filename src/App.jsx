import { useState } from "react";
import "./App.css";
import Home from "./Pages/Home";
import Auth from "./Pages/Auth";
import Checkout from "./Pages/Checkout";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import AuthProvider from "./context/AuthContext";
import ProductDetails from "./Pages/ProductDetails";
import CartProvider from "./context/CartContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Auth" element={<Auth />} />
            <Route path="/Checkout" element={<Checkout />} />
            <Route path="/Products/:id" element={<ProductDetails />} />
          </Routes>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
