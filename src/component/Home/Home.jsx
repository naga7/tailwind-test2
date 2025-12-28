import { Button, Link } from "@heroui/react";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { BallTriangle } from "react-loader-spinner";
import { Await, NavLink, Outlet } from "react-router-dom";
import Spinner from "../Spinner/Spinner";
import All from "../SUBpage/All";

export default function Home() {
  const [Catoegories, setCatoegories] = useState(null);
  const [AllMeals, setAllMeals] = useState(null);

  async function buttonn() {
    let { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    console.log(data.categories);
    setCatoegories(data.categories);
  }

  //-----------------------------------------------------------

  //-----------------------------------------

  useEffect(() => {
    buttonn();
  }, []);
  return (
    <>
      <div className="home mb-10 bg-[#f4f2ee]">
        <div className="container pt-12 mb-12 ms-10  ">
          <h1 className="ps-8 borel-regular font-extrabold text-4xl bg-gradient-to-r  from-orange-400 via-orange-700 to-orange-400 bg-clip-text text-transparent pt-6 ">
            Learn, Cook, Eat Your Food
          </h1>

          {Catoegories?.length > 1 ? (
            <div className="m-5">
              <div className="btnmeals  mt-5 pt-2">
                <ul className="sm:flex hidden mt-8 flex-wrap gap-x-6 gap-y-8  font-medium text-center text-gray-500 border-b border-gray-200 pb-12 ">
                  <li className=" ">
                    {" "}
                    <NavLink
                      to=""
                      className="  me-2  p-2  hover:scale-105  hover:shadow-xl  hover:shadow-gray-300  hover:bg-gray-50  transition-all mb-6 rounded-full     border-1 border-gray-400"
                    >
                      ALL{" "}
                    </NavLink>
                  </li>
                  {Catoegories?.map((num) => {
                    return (
                      <li className=" ">
                        {" "}
                        <NavLink
                          to=" details"
                          className="  me-2  p-2  hover:scale-105  hover:shadow-xl  hover:shadow-gray-300  hover:bg-gray-50  transition-all mb-6 rounded-full     border-1 border-gray-400"
                        >
                          {num.strCategory}{" "}
                        </NavLink>
                      </li>
                    );
                  })}{" "}
                </ul>
              </div>
            </div>
          ) : (
            <Spinner />
          )}
        </div>
      </div>

      {/* ------------------------------ */}
      <All />
    </>
  );
}
