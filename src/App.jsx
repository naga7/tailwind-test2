import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./component/Home/Home";
import Sidebar from "./component/Sidrbar/Sidebar";
import { HeroUIProvider } from "@heroui/react";
import Lay from "./component/Layout/Lay";
import All from "./component/SUBpage/All";
import { path } from "framer-motion/client";
import Details from "./component/SUBpage/Details";

let router = createBrowserRouter([
  {
    path: "",
    element: <Lay />,
    children: [
      {
        index: true,
        element: <Home />,
      },

      { path: "details/:id", element: <Details /> },
    ],
  },
]);

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <HeroUIProvider>
        <RouterProvider router={router} />
      </HeroUIProvider>
    </>
  );
}

export default App;
