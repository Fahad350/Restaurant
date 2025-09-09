import React from "react";

function Qualities() {
  return (
    <>
      <div
        name="Service"
        className="min-h-screen bg-[url('/background.svg')] bg-cover bg-center"
      >
        <br />
        <div className="md:mt-10 mt-1">
          <h1 className="text-center text-4xl font-bold">
            Food Quality & Services
          </h1>
        </div>
        <div className="flex flex-col md:flex-row md:mx-32 justify-center items-center md:space-x-16 space-y-10 md:space-y-0 mt-5 px-4">
          <div className="text-center md:mt-15 max-w-sm">
            <img
              src="/quality_food.svg"
              alt="quality"
              className="mx-auto w-28 md:w-32"
            />
            <h1 className="font-bold text-xl mt-4">Quality Food</h1>
            <p className="mt-2 text-sm md:text-base">
              A high-quality food description aims to reflect what makes the
              food acceptable and desirable to the consumer, encompassing both
              its inherent properties and the overall experience of consuming
              it.
            </p>
          </div>

          {/* Super Taste */}
          <div className="text-center md:mt-15 max-w-sm">
            <img
              src="/super_taste.svg"
              alt="taste"
              className="mx-auto w-28 md:w-32"
            />
            <h1 className="font-bold text-xl mt-4">Super Taste</h1>
            <p className="mt-2 text-sm md:text-base">
              Full of flavor specifically pleasant flavor; implying delicious,
              tasty, appetizing, scrumptious, yummy, juicy, succulent, heavenly,
              inviting, luscious, mouthwatering, palatable, saporous, savory.
            </p>
          </div>

          {/* Fast Delivery */}
          <div className="text-center md:mt-15 max-w-sm">
            <img
              src="/fast_delivery.svg"
              alt="delivery"
              className="mx-auto w-28 md:w-32"
            />
            <h1 className="font-bold text-xl mt-4">Fast Delivery</h1>
            <p className="mt-2 text-sm md:text-base">
              Fast food delivery is a service where prepared food from
              restaurants is brought to a customer's location, prioritizing
              speed and efficiency by utilizing apps, couriers, and pre-cooked
              ingredients.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Qualities;
