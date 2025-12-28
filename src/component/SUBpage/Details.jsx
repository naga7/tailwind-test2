import React, { useEffect, useState } from "react";
import imm from "../../assets/logo-BfNap0Pe.png";
import { Link, useParams } from "react-router-dom";
import { Button } from "@heroui/react";
import { useContext } from "react";
import { DataContext } from "../../DataContext";
import axios from "axios";
export default function Details() {
  const { id } = useParams();
  console.log(id);

  const [detaill, setdetaill] = useState(null);

  useEffect(() => {
    async function getdetails(idd) {
      let { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idd}`
      );

      setdetaill(data.meals[0]);
    }
    getdetails(id);
  }, []);

  console.log(detaill);
  return (
    <>
      <div className="grid  grid-cols-3 h-screen">
        <div className=" p-2.5 p-3 col-span-2 ">
          <h2 className="w-full mt-20 mb-5   borel-regular text-4xl ms-5">
            {detaill?.strMeal}
          </h2>
          <div className="flex ms-5">
            <div className="img  me-8">
              <div className="rounded-2xl bg-amber-200 overflow-hidden">
                <img src={detaill?.strMealThumb} className=" " alt="jj" />
              </div>
              <div className="bttn flex justify-center ">
                {" "}
                <Link
                  to={detaill?.strYoutube}
                  className=" bg-red-600 rounded-2xl m-5 p-6 text-center text-xl  flex items-center "
                >
                  {" "}
                  <i class="fa-brands fa-youtube"></i>
                  <span className="ms-2"> youtube</span>
                </Link>
                <Link
                  to={detaill?.strSource}
                  className="bg-green-800  rounded-2xl m-5 p-6 text-center text-xl  flex items-center "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="size-5"
                  >
                    <path d="M16.555 5.412a8.028 8.028 0 0 0-3.503-2.81 14.899 14.899 0 0 1 1.663 4.472 8.547 8.547 0 0 0 1.84-1.662ZM13.326 7.825a13.43 13.43 0 0 0-2.413-5.773 8.087 8.087 0 0 0-1.826 0 13.43 13.43 0 0 0-2.413 5.773A8.473 8.473 0 0 0 10 8.5c1.18 0 2.304-.24 3.326-.675ZM6.514 9.376A9.98 9.98 0 0 0 10 10c1.226 0 2.4-.22 3.486-.624a13.54 13.54 0 0 1-.351 3.759A13.54 13.54 0 0 1 10 13.5c-1.079 0-2.128-.127-3.134-.366a13.538 13.538 0 0 1-.352-3.758ZM5.285 7.074a14.9 14.9 0 0 1 1.663-4.471 8.028 8.028 0 0 0-3.503 2.81c.529.638 1.149 1.199 1.84 1.66ZM17.334 6.798a7.973 7.973 0 0 1 .614 4.115 13.47 13.47 0 0 1-3.178 1.72 15.093 15.093 0 0 0 .174-3.939 10.043 10.043 0 0 0 2.39-1.896ZM2.666 6.798a10.042 10.042 0 0 0 2.39 1.896 15.196 15.196 0 0 0 .174 3.94 13.472 13.472 0 0 1-3.178-1.72 7.973 7.973 0 0 1 .615-4.115ZM10 15c.898 0 1.778-.079 2.633-.23a13.473 13.473 0 0 1-1.72 3.178 8.099 8.099 0 0 1-1.826 0 13.47 13.47 0 0 1-1.72-3.178c.855.151 1.735.23 2.633.23ZM14.357 14.357a14.912 14.912 0 0 1-1.305 3.04 8.027 8.027 0 0 0 4.345-4.345c-.953.542-1.971.981-3.04 1.305ZM6.948 17.397a8.027 8.027 0 0 1-4.345-4.345c.953.542 1.971.981 3.04 1.305a14.912 14.912 0 0 0 1.305 3.04Z" />
                  </svg>
                  <span className="ms-2">source</span>{" "}
                </Link>
              </div>
            </div>
            <p className="font-Pacifico font-sans text-xl">
              {detaill?.strInstructions}
            </p>
          </div>
        </div>
        <div className="table  p-3 mt-35 ">
          <div className="bg-white rounded-2xl p-4">
            <h2 className="text-2xl font-semibold mb-4 border-b-4 p-2">
              Ingredients
            </h2>
            <div className="flex justify-between p-2 border-b-2 last-of-type:border-b-0 ">
              <span>Sugar :</span>
              <span>100g</span>
            </div>
            <div className="flex justify-between p-2 border-b-2 last-of-type:border-b-0 ">
              <span>Sugar :</span>
              <span>100g</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
