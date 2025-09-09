import React from "react";
import { Link } from "react-scroll";

function About() {
  return (
    <>
      <div
        name="About"
        className="flex flex-col md:flex-row md:space-x-20 md:mx-10 justify-center items-center md:mt-15 px-4"
      >
        {/* Left side */}
        <div className="w-full md:w-1/2 justify-center items-center text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold md:text-center md:mt-0 mt-10">
            About US
          </h1>
          <h3 className="mt-2 text-lg md:text-xl md:text-center">
            The Only Thing We're Serious About is Food!
          </h3>
          <p className="mt-6 text-justify text-sm md:text-base">
            The Golden Fork restaurant is an establishment that prepares and
            serves food and drinks to paying customers, usually to be consumed
            on-premises, but also through take-out or delivery services.
            Restaurants vary widely in their offerings and price points, from
            fast-food joints and family-style eateries to luxury dining
            experiences. !
          </p>
          <Link to="Menu" smooth={true} duration={500} offset={-90}>
            <button className="mt-8 btn rounded-full mx-auto block bg-amber-600 hover:bg-cyan-500 text-white">
              Explore Menu
            </button>
          </Link>
        </div>

        <div className="w-full md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="/about.png"
            alt="about"
            className="w-full max-w-sm md:max-w-md h-auto object-contain"
          />
        </div>
      </div>
      <br />
      <br />
    </>
  );
}

export default About;
