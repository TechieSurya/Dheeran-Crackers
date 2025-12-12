import React from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import BestSellers from "./BestSellers";
import Testimonials from "./Testimonials";
import NewArrivalsPreview from "./NewArrivalsPreview";
import OfferBanner from "./OfferBanner";
import CollectionsByOccasion from "./CollectionsByOccasion";

 
const Home = () => {
  return (
    <div style={{ width: "100%", overflowX: "hidden" }}>
      <Hero />
      <Categories />
      <BestSellers />
      <OfferBanner />
     <NewArrivalsPreview />
     <CollectionsByOccasion />
      <Testimonials />
      
    </div>
  );
};

export default Home;
