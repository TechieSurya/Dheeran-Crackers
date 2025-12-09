import React from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import BestSellers from "./BestSellers";
import Offers from "./Offers";
import Safety from "./Safety";
import Testimonials from "./Testimonials";
import Footer from "../../components/Footer";
import NewArrivals from "./NewArrivals";
 
const Home = () => {
  return (
    <div style={{ width: "100%", overflowX: "hidden" }}>
      <Hero />
      <Categories />
      <BestSellers />
      <NewArrivals />
      
      
      <Testimonials />
    </div>
  );
};

export default Home;
