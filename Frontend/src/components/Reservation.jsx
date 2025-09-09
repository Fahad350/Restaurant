import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Reservation() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/reservation/send",
        { firstName, lastName, email, phone, time, date },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setFirstName(""),
        setLastName(""),
        setEmail(""),
        setDate(""),
        setPhone(""),
        setTime("");
      navigate("/success");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <>
      <div
        name="Reservation"
        className="bg-[url('/reserve.svg')] bg-cover bg-center"
      >
        <div>
          <div className="hero  min-h-screen px-4">
            <div className="hero-content flex-col lg:flex-row-reverse w-full">
              <div className="text-center lg:text-left max-w-lg">
                <h1 className="text-4xl md:text-5xl font-bold text-center">
                  Reserve Your Table now!
                </h1>
                <img src="/reservation.png" alt="" />
              </div>

              <div className="card bg-base-100 w-full max-w-md shadow-2xl">
                <div className="card-body">
                  <fieldset className="fieldset grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">First Name</label>
                      <input
                        type="text"
                        className="input w-full"
                        placeholder="Your First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label">Last Name</label>
                      <input
                        type="text"
                        className="input w-full"
                        placeholder="Your Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label">Email</label>
                      <input
                        type="email"
                        className="input w-full"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label">Phone</label>
                      <input
                        type="tel"
                        className="input w-full"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label">Date</label>
                      <input
                        type="date"
                        className="input w-full"
                        placeholder="Select Booking Date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label">Time</label>
                      <input
                        type="time"
                        className="input w-full"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                      />
                    </div>
                  </fieldset>

                  {/* Button Full Width on Small Screens */}
                  <button
                    onClick={handleReservation}
                    className="btn bg-amber-500 text-white mt-6 w-full md:w-1/2 mx-auto rounded-full"
                  >
                    Reservation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reservation;
