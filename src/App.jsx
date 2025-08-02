// The main/root file of this app

import React from "react";
import { useState, useEffect } from "react"
import Navbar from "./components/Navbar/NavbarUI";
import Hero from "./components/Hero/HeroUI";
import Products from "./components/Products/ProductsUI";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "./components/TopProducts/TopProductsUI";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/SubscribeUI";
import Testimonials from "./components/Testimonials/TestimonialsUI";
import Footer from "./components/Footer/FooterUI";
import Popup from "./components/Popup/PopupUI";

const App = () => {
  const [orderPopup, setOrderPopup] = useState(false); 

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar handleOrderPopup={handleOrderPopup} />
      <Hero handleOrderPopup={handleOrderPopup} />
      <Products />
      <TopProducts handleOrderPopup={handleOrderPopup} />
      <Banner />
      <Subscribe />
      <Products />
      <Testimonials />
      <Footer />
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </div>
  );
};

export default App;
