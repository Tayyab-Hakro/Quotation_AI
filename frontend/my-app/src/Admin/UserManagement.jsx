import React, { useEffect, useState } from "react";
import { Search, Plus, MoreVertical } from "lucide-react";
import Popup from "reactjs-popup";
import axios from "axios";
import { toast } from "react-toastify";

const UserAvatar = ({ initials, color }) => (
  <div
    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white bg-${color}-500 flex-shrink-0`}
  >
    {initials.slice(0, 2)}
  </div>
);

const AccessTag = ({ children, type }) => {
  const baseClasses = "px-3 py-1 text-xs rounded-lg font-medium";
  const tagClasses =
    type === "export"
      ? "bg-blue-100 text-blue-800"
      : "bg-purple-100 text-purple-800";
  return <span className={`${baseClasses} ${tagClasses}`}>{children}</span>;
};

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [searchValue, setSearchValue] = useState("");

  // ============================
  //     FETCH USERS FROM API
  // ============================
  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/admin/api/userprofle",
        { withCredentials: true }
      );

      if (response.data.success) {
        setUsers(response.data.getUsers); // FIXED
      } else {
        toast.error("Unable to load users");
      }
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ============================
  //        ADD NEW USER
  // ============================
  const AddNewUser = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/admin/api/userprofle",
        { username, email, password },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success("User added successfully!");
        fetchUsers(); // reload user list
        setUsername("");
        setEmail("");
        setPassword("");
      } else {
        toast.error(response.data.message || "User not added");
      }
    } catch (error) {
      toast.error("Failed to add user");
    }
  };

  const getColor = (id) => {
    const colors = [
      "blue",
      "red",
      "green",
      "orange",
      "purple",
      "teal",
      "indigo",
      "pink",
      "yellow",
    ];
    return colors[id % colors.length];
  };

  // Search Filter
  const filteredUsers = users.filter((user) =>
    user.username?.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen px-4 py-8 bg-gray-100 sm:px-8">
      <div className="w-full p-6 bg-white shadow-lg rounded-xl">

        {/* Header */}
        <header className="flex items-start justify-between pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              User Management
            </h1>
            <p className="mt-1 text-gray-500">
              Manage your team members and their permissions
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">
                Brown Martin
              </p>
              <p className="text-xs text-gray-500">Business owner</p>
            </div>
            <img
              className="w-10 h-10 rounded-full"
              src="https://via.placeholder.com/150/0000FF/FFFFFF?text=BM"
              alt="Brown Martin"
            />
          </div>
        </header>

        {/* Search + Add User */}
        <div className="flex flex-wrap items-center justify-between mt-6 space-x-4">
          <p className="mb-4 text-xl font-semibold text-gray-900 sm:mb-0">
            All Users <span className="font-normal text-gray-500">{users.length}</span>
          </p>

          <div className="flex items-center justify-end flex-grow space-x-4">
            <div className="relative flex items-center flex-grow max-w-lg p-2 border border-gray-300 rounded-lg">
              <Search className="w-5 h-5 mr-2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full text-gray-700 focus:outline-none"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>

            {/* Add User Popup */}
            <Popup
              trigger={
                <button className="flex items-center px-4 py-2 font-medium text-white transition duration-150 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700">
                  <Plus className="w-5 h-5 mr-2" />
                  Add User
                </button>
              }
              position="left center"
            >
              <div className="p-6 bg-white rounded-lg shadow-xl" style={{ minWidth: "350px" }}>
                <h2 className="mb-6 text-2xl font-semibold">Add User</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">User Name</label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full p-2 mt-1 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-2 mt-1 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full p-2 mt-1 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    onClick={AddNewUser}
                    className="px-6 py-2 text-white bg-black rounded-lg hover:bg-gray-800"
                  >
                    Add
                  </button>
                </div>
              </div>
            </Popup>
          </div>
        </div>

        {/* User Table */}
        <div className="w-full mt-6 overflow-x-auto">
          <div className="grid grid-cols-[30px_2fr_1.5fr_1fr_1fr_30px] items-center text-sm font-semibold text-gray-500 bg-gray-50 py-3 px-4 rounded-t-lg border-b border-gray-200 min-w-[700px]">
            <input type="checkbox" className="w-4 h-4 text-blue-600 rounded form-checkbox" />
            <span>User name</span>
            <span>Access</span>
            <span className="flex items-center cursor-pointer">Last active <span className="ml-1">↓</span></span>
            <span className="flex items-center cursor-pointer">Date added <span className="ml-1">↓</span></span>
            <span className="opacity-0">Actions</span>
          </div>

          <div className="divide-y divide-gray-100">
            {filteredUsers.map((user) => (
              <div
                key={user._id}
                className="grid grid-cols-[30px_2fr_1.5fr_1fr_1fr_30px] items-center py-4 px-4 hover:bg-gray-50 transition duration-100 min-w-[700px]"
              >
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded form-checkbox" />
                <div className="flex items-center space-x-3">
                  <UserAvatar initials={user.username?.slice(0, 2).toUpperCase()} color={getColor(user._id)} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{user.username}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <AccessTag type="export">Data export</AccessTag>
                  <AccessTag type="import">Data import</AccessTag>
                </div>

                <span className="text-sm text-gray-700">N/A</span>
                <span className="text-sm text-gray-700">{user.createdAt?.slice(0, 10)}</span>

                <button className="p-1 text-gray-400 transition rounded-full hover:text-gray-600 hover:bg-gray-200">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 space-x-2">
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`w-8 h-8 rounded-full text-sm font-medium transition duration-150 ${
                page === 1
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserManagement;
