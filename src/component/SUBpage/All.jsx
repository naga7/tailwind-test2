import React, { useEffect, useState } from "react";
import img from "../../assets/logo-BfNap0Pe.png";
import { Button, Card, CardBody, CardFooter } from "@heroui/react";
import axios from "axios";
import { Link } from "react-router-dom";
export default function All() {
  const [AllMeals, setAllMeals] = useState(null);

  async function AlllMeals() {
    let { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s"
    );
    console.log(data.meals);
    setAllMeals(data.meals);
  }

  //-----------------------------------------------------------
  // {
  //   Catoegories?.map((num) => {
  //     return (
  //       <li className=" ">
  //         {" "}
  //         <NavLink
  //           to=""
  //           className="  me-2  p-2  hover:scale-105  hover:shadow-xl  hover:shadow-gray-300  hover:bg-gray-50  transition-all mb-6 rounded-full     border-1 border-gray-400"
  //         >
  //           {num.strCategory}{" "}
  //         </NavLink>
  //       </li>
  //     );
  //   });
  // }
  // {
  //   (" ");
  // }
  //-----------------------------------------

  useEffect(() => {
    AlllMeals();
  }, []);
  console.log();

  return (
    <>
      <div className="mt-20 m-5 bg-[#f4f2ee] ">
        <div className="gap-3 gap-y-15 grid lg:grid-cols-4 sm:grid-cols-1 md:grid-cols-2">
          {AllMeals?.map((meal) => {
            return (
              <Card
                shadow="sm"
                className="bg-white block rounded-3xl w-70 overflow-visible group   hover:scale-105  hover:shadow-xl  hover:shadow-gray-300  hover:bg-gray-50  transition-all   duration-700 "
              >
                <CardBody className="overflow-visible p-0 flex justify-center items-center relative z-50 -top-8 rounded-full group-hover:rotate-[360deg]     duration-700  transition-all ">
                  <img
                    alt=""
                    className="w-[200px] object-cover h-[200px] bg-amber-950 rounded-full z-60 shadow-xl shadow-gray-500 "
                    radius="lg"
                    shadow="sm"
                    src={meal.strMealThumb}
                    width="100%"
                  />
                </CardBody>
                <CardFooter className="flex flex-wrap justify-center items-center p-2">
                  <h2 className="w-full text-center borel-regular text-2xl ">
                    {meal.strMeal}
                  </h2>
                  <h3 className="flex justify-center w-full m-1 p-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6 text-green-800"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
                      />
                    </svg>
                    <span className="ms-2 text-green-800">{meal.strArea}</span>
                  </h3>
                  <Link
                    to={`details/${meal.idMeal}`}
                    className="bg-success  p-2 ps-5 pe-5 rounded-2xl border-0 text-center"
                  >
                    View recipe {console.log({})}
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}
