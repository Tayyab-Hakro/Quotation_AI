import React from "react";
import { Link } from "react-router-dom";
import { IoMdHome } from "react-icons/io";
import { FaUsers, FaUserCog } from "react-icons/fa";
import { IoDocuments } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { TbMessageDots } from "react-icons/tb";

function Adminsidebar() {
  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: IoMdHome },
    { name: "Client List", path: "/admin/clients", icon: FaUsers },
    { name: "Templates", path: "/admin/templates", icon: IoDocuments },
    { name: "User Management", path: "/admin/usermanagement", icon: FaUserCog },
  ];

  return (
    <div className="w-[250px] h-screen bg-gray-100 text-gray-800 flex flex-col border-r border-gray-300">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pb-6">
        <div className="flex items-center text-xl font-bold text-blue-600">
          <TbMessageDots className="mr-2 text-2xl" />
          SD Quotation
        </div>
      </div>

      {/* Create Quotation Button */}
      <div className="flex items-center justify-center gap-2 py-3 mx-4 mb-6 font-semibold text-white bg-gray-800 rounded-md cursor-pointer">
        <MdOutlineAdd className="text-xl" />
        Create Quotation
      </div>

      {/* Navigation */}
      <nav>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isDashboard = item.name === "Dashboard";

          return (
            <Link to={item.path} key={item.name}>
              <div
                className={`flex items-center gap-4 px-6 py-3 cursor-pointer text-[16px] 
                ${isDashboard ? "bg-gray-200 font-semibold" : "hover:bg-gray-200"}
              `}
              >
                <Icon className="text-xl" />
                {item.name}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Profile Section */}
      <div className="flex items-center gap-3 px-6 py-5 mt-auto border-t border-gray-300">
        <div className="w-10 h-10 overflow-hidden bg-gray-300 rounded-full">
          <img
            src="https://via.placeholder.com/40"
            className="object-cover w-full h-full"
            alt="User"
          />
        </div>

        <div>
          <div className="font-bold text-[15px]">Brown Martin</div>
          <div className="text-[13px] text-gray-600">Business owner</div>
        </div>
      </div>
    </div>
  );
}

export default Adminsidebar;
