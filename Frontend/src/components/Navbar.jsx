import React from "react";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <>
      <div className="navbar fixed bg-[url('/center.svg')] bg-cover bg-center shadow-sm px-6 justify-between z-40 ">
        <div className="navbar bg-base-100 shadow-sm">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <Link to="Home" smooth={true} duration={500} offset={-70}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="About" smooth={true} duration={500} offset={-70}>
                    About US
                  </Link>
                </li>
                <li>
                  <Link to="Service" smooth={true} duration={500} offset={-70}>
                    Service
                  </Link>
                  <a></a>
                </li>
                <li>
                  <Link to="Menu" smooth={true} duration={500} offset={-70}>
                    Menu
                  </Link>
                </li>
                <li>
                  <Link to="Info" smooth={true} duration={500} offset={-80}>
                    Info
                  </Link>
                </li>
                <li>
                  <Link to="Team" smooth={true} duration={500} offset={-80}>
                    Team
                  </Link>
                </li>
                <li>
                  <Link
                    to="Reservation"
                    smooth={true}
                    duration={500}
                    offset={-80}
                  >
                    Reservation
                  </Link>
                </li>
              </ul>
            </div>
            <Link
              to="Home"
              smooth={true}
              duration={500}
              offset={-90}
              className="btn bg-amber-400 text-xl hover:bg-amber-400 hover:scale-110 duration-300"
            >
              The Golden Fork
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 ">
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link to="Home" smooth={true} duration={500} offset={-70}>
                  Home
                </Link>
              </li>
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link to="About" smooth={true} duration={500} offset={-100}>
                  About US
                </Link>
              </li>
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link to="Service" smooth={true} duration={500} offset={-70}>
                  Service
                </Link>
              </li>
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link to="Menu" smooth={true} duration={500} offset={-90}>
                  Menu
                </Link>
              </li>
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link to="Info" smooth={true} duration={500} offset={-80}>
                  Info
                </Link>
              </li>
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link to="Team" smooth={true} duration={500} offset={-100}>
                  Team
                </Link>
              </li>
              <li className=" hover:bg-amber-400 hover:scale-110 duration-300">
                <Link
                  to="Reservation"
                  smooth={true}
                  duration={500}
                  offset={-80}
                >
                  Reservation
                </Link>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <Link to="Menu" smooth={true} duration={500} offset={-90}>
              <button className=" btn rounded-full md:w-30 md:h-10  bg-amber-400  hover:bg-black hover:text-white text-xl">
                Menu
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
