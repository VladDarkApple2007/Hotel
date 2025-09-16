import React from "react";
import Navbar from "./Component/Navbar/Navbar";
import "./styles.css";
import Footer from "./Component/Footer/Footer";
import Home from "./Page/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PriceRoom from "./Page/PriceRoom";
import Article from "./Page/Article/Article";
import Information from "./Page/Information/Information";
import Order from "./Page/Order/Order";
import ProductCart from "./Page/ProductCart/ProductCart";
import FullBoard from "./Page/FullBoard/FullBoard";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/room" element={<PriceRoom />} />
          <Route path="/article" element={<Article />} />
          <Route path="/information" element={<Information />} />
          <Route path="/order/:id" element={<Order />} />
          <Route path="/product/:id" element={<ProductCart />} />
          <Route path="/full-board" element={<FullBoard />} />
        </Routes>
        <Footer />

        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
