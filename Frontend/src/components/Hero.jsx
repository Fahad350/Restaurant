import React from "react";

function Hero() {
  return (
    <>
      <div
        name="Home"
        className="flex justify-center items-center min-h-screen bg-[url('/background.svg')] bg-cover bg-center px-4"
      >
        <div className="w-full max-w-7xl flex flex-col items-center text-center">
          <div className="box1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl md:mt-22 mt-22">
              Delicious Foods
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center sm:space-x-6 md:space-x-30 mt-4">
              <img
                src="/dinner1.jpeg"
                alt="dinner"
                className="w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 lg:w-60 lg:h-60 mx-auto sm:mx-0 mt-4 sm:mt-0"
              />
              <img
                src="/logo.png"
                alt="logo"
                className="w-20 h-20 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto sm:mx-0"
              />

              <img
                src="/hero2.png"
                alt="hero2"
                className="w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 lg:w-60 lg:h-60 mx-auto sm:mx-0 mt-4 sm:mt-0"
              />
            </div>

            <div className="flex justify-center mt-6">
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <img
                  src="/hero1.png"
                  alt="hero1"
                  className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56"
                />
                <img
                  src="/dinner3.png"
                  alt="dinner3"
                  className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56"
                />
                <img
                  src="/dinner4.png"
                  alt="dinner4"
                  className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
