import React from "react";
import Hero from "./Section/Hero";
import Categories from "./Section/Categories";
import IslamicBooksSection from "./Section/IslamicBooksSection";
import PopularBooksSection from "./Section/PopularBooksSection";
import BookServiceH from "./Section/BookServiceH";
import ShopSection from "./Section/ShopSection";
import TrustSection from "./Section/TrustSection";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <IslamicBooksSection></IslamicBooksSection>
      <PopularBooksSection></PopularBooksSection>
      <Categories></Categories>
      <BookServiceH></BookServiceH>
      <ShopSection></ShopSection>
      <TrustSection></TrustSection>
    </div>
  );
};

export default Home;
