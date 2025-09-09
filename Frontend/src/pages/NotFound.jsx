import React from "react";
import { Link as Link1 } from "react-router-dom";

function NotFound() {
  return (
    <>
      <div className="flex justify-center items-center mt-10">
        <div>
          <img src="/notFound.svg" alt="not found" />
          <br />
          <br />
          <Link1 to={"/"}>
            <button className="btn block mx-auto bg-black w-50 h-15 text-xl text-white rounded-full">
              Back to Home
            </button>
          </Link1>
        </div>
      </div>
    </>
  );
}

export default NotFound;
