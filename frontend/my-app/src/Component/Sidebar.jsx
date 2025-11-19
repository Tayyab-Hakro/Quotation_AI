import React from "react";
import { ClipboardList, Users, LayoutGrid, ChevronLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import useIsAdminLoggedIn from "../Auths/AdminAuth"; // your hook

const Sidebar = () => {
  const location = useLocation();
  const isAdmin = useIsAdminLoggedIn();

  const navItems = [
    { name: "Quotation", icon: ClipboardList, path: "/quotations", adminOnly: false },
    { name: "Client List", icon: Users, path: "/clients", adminOnly: false },
    { name: "Templates", icon: LayoutGrid, path: "/templates", adminOnly: false },
    { name: "View History", icon: LayoutGrid, path: "/history", adminOnly: false },
    { name: "Admin Dashboard", icon: LayoutGrid, path: "/admin/dashboard", adminOnly: true },
    { name: "User Management", icon: LayoutGrid, path: "/admin/usermanagement", adminOnly: true },
    { name: "Profile", icon: LayoutGrid, path: "/admin/profile", adminOnly: true },
    { name: "login", icon: LayoutGrid, path: "/logins", adminOnly: false },
  ];

  const LogoIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-blue-500"
    >
      <path d="M12 2l-2 3h4l-2-3z" />
      <path d="M6 8l-3 4h6l-3-4z" />
      <path d="M18 8l3 4h-6l3-4z" />
      <path d="M12 14l-2 3h4l-2-3z" />
      <path d="M6 18l-3 4h6l-3-4z" />
      <path d="M18 18l3 4h-6l3-4z" />
    </svg>
  );

  if (isAdmin === null) {
    // still checking login
    return <div className="p-4">Loading sidebar...</div>;
  }

  return (
    <div className="fixed top-0 left-0 flex flex-col justify-between w-64 h-full bg-white shadow-xl">
      <div>
        {/* Logo */}
        <div className="flex items-center justify-between h-16 p-4 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <LogoIcon />
            <h1 className="text-lg font-semibold text-gray-900">SD Quotation</h1>
          </div>
          <button className="p-1 text-gray-400 transition duration-150 bg-gray-100 rounded-full hover:text-gray-700 hover:bg-gray-200">
            <ChevronLeft className="w-5 h-5 stroke-1.5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems
            .filter(item => !item.adminOnly || isAdmin) // show admin routes only if logged in
            .map((item, i) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={i}
                  to={item.path}
                  className={`flex items-center space-x-3 p-3 rounded-xl transition duration-150 ${
                    active
                      ? "bg-slate-900 text-white shadow-md font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
        </nav>
      </div>

      {/* User Info */}
      {isAdmin && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center space-x-3">
            <img
              className="object-cover w-10 h-10 rounded-full"
              src="https://placehold.co/100x100/1e293b/ffffff?text=BM"
              alt="Admin"
            />
            <div>
              <p className="text-sm font-semibold text-gray-800">Admin Name</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
