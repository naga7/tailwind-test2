import React from "react";
import Sidebar from "../Sidrbar/Sidebar";
import Home from "../Home/Home";
import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";

export default function Lay() {
  return (
    <>
      <div className="container  grid  grid-cols-6 overflow-hidden bg-[#f4f2ee]">
        <div className="side">
          <Sidebar />
        </div>
        <div className="home col-span-5">
          <Outlet />
        </div>{" "}
      </div>
      <div className="grid grid-rows-1">
        <Footer />
      </div>
    </>
  );
}
