import React from "react";
import { Link as Link1 } from "react-router-dom";

function Success() {
  return (
    <>
      <div className="bg-[url('/center.svg')] bg-cover bg-center h-screen">
        <div className="flex justify-center items-center  ">
          <div>
            <h1 className="text-4xl  text-center mt-10">
              Your Table is Reserved!
            </h1>
            <img src="/sandwich.png" alt="success" />
            <br />

            <Link1 to={"/"}>
              <button className="btn block mx-auto bg-amber-500 w-50 h-15 text-xl text-white rounded-full">
                Back to Home
              </button>
            </Link1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Success;
