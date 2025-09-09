import React from "react";

function Who_we_are() {
  return (
    <>
      <div name="Info" className="bg-[url('/center.svg')] bg-cover bg-center">
        <br />
        <div className="flex flex-col  md:flex-row justify-center items-center md:mx-10 mx-4 md:space-x-4 space-y-6 md:space-y-0 md:mt-10 mt-10 ">
          <div className="grid grid-cols-2 gap-6 md:gap-10 text-center w-full md:w-1/2">
            <div>
              <h1 className="text-3xl font-bold">14+</h1>
              <h3 className="text-xl md:text-2xl">Restaurants</h3>
            </div>
            <div>
              <h1 className="text-3xl font-bold">90+</h1>
              <h3 className="text-xl md:text-2xl">Chefs In Kitchen</h3>
            </div>
            <div>
              <h1 className="text-3xl font-bold">08+</h1>
              <h3 className="text-xl md:text-2xl">Years Of Experience</h3>
            </div>
            <div>
              <h1 className="text-3xl font-bold">200+</h1>
              <h3 className="text-xl md:text-2xl">Food Dishes</h3>
            </div>
          </div>

          <div className=" md:w-1/2 flex justify-center md:justify-end">
            <img
              src="/whoweare.png"
              alt="Who We Are"
              className="w-full h-auto max-w-[500px] md:max-w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Who_we_are;
