import React from "react";
import "../styles/HomePage.css";
import Hero from "../components/home/Hero";
import Specials from "../components/home/Specials";
import Testimonials from "../components/home/Testimonials";
import About from "../components/home/About";

const HomePage = () => {
  return (
    <main role="main">
      <Hero />
      <Specials />
      <Testimonials />
      <About />
    </main>
  );
};

export default HomePage;
