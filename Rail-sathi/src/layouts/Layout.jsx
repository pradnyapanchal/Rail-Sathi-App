import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import FeatureMenu from "../features/FeatureMenu";

const Layout = () => {
  return (
    <div className="flex flex-col ">
      <Navbar />

      <div className="flex-1 pt-16 pb-1">
        <FeatureMenu />
        

        
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default Layout;
