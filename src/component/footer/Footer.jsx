import React from "react";
import img1 from "../../assets/logo-BfNap0Pe.png";
export default function Footer() {
  return (
    <>
      <div className="footer relative bottom-0 start-0 right-0 z-90 bg-white">
        <div className="container w-80% ">
          <div className="flex justify-between grid grid-cols-3 border-b  border-gray-200">
            <div className=" par1 flex m-10  items-center col-span-2  ">
              <img src={img1} alt=" " className="w-25 m-5" />
              <h2 className="text-2xl  font-bold font-black ">Recipe </h2>
            </div>
            <div className="text-center flex items-center justify-center">
              <h2 className="font-bold text-2xl text-blue-800">Route</h2>
            </div>
          </div>
          <div className="p-10 text-center pm-10">
            <p>© 2025 Nagy Osama™. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </>
  );
}
