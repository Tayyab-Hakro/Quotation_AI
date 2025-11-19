import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Component/Sidebar";

const Layout = () => {
  return (
    <div className="flex w-full h-screen bg-gray-50">
      <Sidebar />

      {/* Main Content Area (dynamic content via routes) */}
      <main className="flex-1 p-6 ml-64 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
