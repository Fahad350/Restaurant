import React from "react";

function Team() {
  return (
    <>
      <div name="Team">
        <h1 className="font-bold text-4xl text-center  mt-10">Our Team </h1>
        <h4 className="text-2xl text-center mb-12 mt-5 ">
          Meet "The Golden Fork" Successfull Team (Founder, Head Cheif, Senior
          Cheif and Other Staff Members)
        </h4>
        <div className="grid md:grid-cols-4 grid-cols-2 md-mt-20 mt-5 md:mx-20 mx-1">
          <div className="">
            <img
              src="/team_member_1.png"
              alt=""
              className="w-50 h-50 md:ml-23"
            />
            <br />
            <h1 className="font-bold text-xl md:ml-36 ml-12">Lei Shang</h1>
            <h4 className="md:ml-28 ml-2">Founder & Head Cheif</h4>
          </div>
          <div>
            <img
              src="/team_member_2.png"
              alt=""
              className="w-50 h-50 md:ml-15"
            />
            <br />
            <h1 className="font-bold text-xl md:ml-23 ml-8">Wade Warner</h1>
            <h4 className="md:ml-25 ml-9">Fast Food Cheif</h4>
          </div>
          <div>
            <img
              src="/team_member_3.png"
              alt=""
              className="w-50 h-50 mt-10 md:mt-0 md:ml-10"
            />
            <br />
            <h1 className="font-bold text-xl md:ml-23 ml-11">Jhon Waye</h1>
            <h4 className="md:ml-23 ml-11">Suacage Cheif</h4>
          </div>
          <div>
            <img
              src="/team_member_4.png"
              alt=""
              className="w-50 h-50 mt-10 md:mt-0"
            />
            <br />
            <h1 className="font-bold text-xl md:ml-15 ml-13">Alex Coal</h1>
            <h4 className="md:ml-15 ml-13">Senior Cheif</h4>
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
    </>
  );
}

export default Team;
