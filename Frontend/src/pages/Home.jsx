import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Qualities from "../components/Qualities";
import Menu from "../components/Menu";
import Who_we_are from "../components/Who_we_are";
import Team from "../components/Team";
import Reservation from "../components/Reservation";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Qualities />
      <Menu />
      <Who_we_are />
      <Team />
      <Reservation />
      <Footer />
    </>
  );
}

export default Home;
