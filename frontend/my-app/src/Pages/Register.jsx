import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

axios.defaults.withCredentials = true; // allow cookies

function AdminAccess() {
  const [screen, setScreen] = useState("loginUser");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    adminName: "",
    company: "",
  });

  // ======= Redirect if admin is already logged in =======
  useEffect(() => {
    const token = Cookies.get("admintoken"); // read admin cookie
    if (token) {
      navigate("/admin/dashboard"); // redirect if admin logged in
    }
  }, [navigate]);

  const reset = () => {
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      adminName: "",
      company: "",
    });
  };

  const switchScreen = (val) => {
    reset();
    setScreen(val);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ============================ CREATE ADMIN =============================
  const handleCreateAdmin = async () => {
    try {
      if (
        !formData.adminName ||
        !formData.company ||
        !formData.email ||
        !formData.password
      ) {
        toast.error("Please fill all required fields.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        toast.error("Passwords do not match!");
        return;
      }

      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/admin/api/signupAdmin",
        {
          username: formData.adminName,
          role: "admin",
          email: formData.email,
          password: formData.password,
          companyname: formData.company,
        }
      );

      toast.success(res.data?.message || "Admin created successfully!");
      reset();
      switchScreen("loginAdmin");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error creating admin");
    } finally {
      setLoading(false);
    }
  };

  // ============================ ADMIN LOGIN =============================
  const handleLoginAdmin = async () => {
    try {
      if (!formData.email || !formData.password) {
        toast.error("Please enter email & password");
        return;
      }

      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/admin/api/loginadmin",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      toast.success(res.data?.message || "Admin Login successful");
      reset();
      navigate("/admin/dashboard"); // redirect after login
    } catch (error) {
      toast.error(error?.response?.data?.message || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  // ============================ USER LOGIN =============================
  const handleLoginUser = async () => {
    try {
      if (!formData.email || !formData.password) {
        toast.error("Please enter email & password");
        return;
      }

      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login-user",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      toast.success(res.data?.message || "User login successful");
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || "User login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (screen === "createAdmin") return handleCreateAdmin();
    if (screen === "loginAdmin") return handleLoginAdmin();
    if (screen === "loginUser") return handleLoginUser();
  };

  return (
    <div className="w-full max-w-lg mx-auto mt-10 bg-white border shadow-md p-7 rounded-xl">
      {/* LOGIN USER */}
      {screen === "loginUser" && (
        <>
          <h1 className="mb-4 text-2xl font-bold">Login as User</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="email"
              onChange={handleChange}
              value={formData.email}
              placeholder="Email"
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="password"
              type="password"
              onChange={handleChange}
              value={formData.password}
              placeholder="Password"
              className="w-full p-3 border rounded-lg"
            />

            <button
              disabled={loading}
              className="w-full p-3 text-white bg-blue-600 rounded-lg"
            >
              {loading ? "Please wait..." : "Login User"}
            </button>
          </form>

          <div className="mt-4 space-y-2">
            <button
              onClick={() => switchScreen("loginAdmin")}
              className="w-full p-3 text-white bg-blue-500 rounded-lg"
            >
              Login as Admin
            </button>
            <button
              onClick={() => switchScreen("createAdmin")}
              className="w-full p-3 text-white bg-green-600 rounded-lg"
            >
              Create Admin Account
            </button>
          </div>
        </>
      )}

      {/* LOGIN ADMIN */}
      {screen === "loginAdmin" && (
        <>
          <h1 className="mb-4 text-2xl font-bold">Login as Admin</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="email"
              onChange={handleChange}
              value={formData.email}
              placeholder="Admin Email"
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="password"
              type="password"
              onChange={handleChange}
              value={formData.password}
              placeholder="Password"
              className="w-full p-3 border rounded-lg"
            />
            <button
              disabled={loading}
              className="w-full p-3 text-white bg-blue-600 rounded-lg"
            >
              {loading ? "Please wait..." : "Login Admin"}
            </button>
          </form>

          <div className="mt-4 space-y-2">
            <button
              onClick={() => switchScreen("loginUser")}
              className="w-full p-3 text-white bg-gray-500 rounded-lg"
            >
              Login as User
            </button>
            <button
              onClick={() => switchScreen("createAdmin")}
              className="w-full p-3 text-white bg-green-600 rounded-lg"
            >
              Create Admin Account
            </button>
          </div>
        </>
      )}

      {/* CREATE ADMIN */}
      {screen === "createAdmin" && (
        <>
          <h1 className="mb-4 text-2xl font-bold">Create New Admin</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="adminName"
              onChange={handleChange}
              value={formData.adminName}
              placeholder="Admin Name"
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="company"
              onChange={handleChange}
              value={formData.company}
              placeholder="Company Name"
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="email"
              onChange={handleChange}
              value={formData.email}
              placeholder="Admin Email"
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="password"
              type="password"
              onChange={handleChange}
              value={formData.password}
              placeholder="Password"
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="confirmPassword"
              type="password"
              onChange={handleChange}
              value={formData.confirmPassword}
              placeholder="Confirm Password"
              className="w-full p-3 border rounded-lg"
            />

            <button
              disabled={loading}
              className="w-full p-3 text-white bg-green-600 rounded-lg"
            >
              {loading ? "Please wait..." : "Create Admin"}
            </button>
          </form>

          <div className="mt-4 space-y-2">
            <button
              onClick={() => switchScreen("loginAdmin")}
              className="w-full p-3 text-white bg-blue-600 rounded-lg"
            >
              Login as Admin
            </button>
            <button
              onClick={() => switchScreen("loginUser")}
              className="w-full p-3 text-white bg-gray-500 rounded-lg"
            >
              Login as User
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminAccess;
