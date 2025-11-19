import React, { useState, useEffect, useCallback } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import axios from "axios";

import Layout from "./layout/Layout";
import Quotations from "./Pages/Quotations";
import Register from "./Pages/Register";
import ViewHistory from "./Pages/ViewHistory";
import Templetes from "./Pages/Templetes";

import AdminLayout from "./Admin/AdminComponent/AdminLayout";
import Dashboard from "./Admin/Dashboard";
import Adminprofile from "./Admin/AdminComponent/Adminprofile";
import AdminClient from "./Admin/AdminComponent/AdminClient";

// Allow cookies from backend
axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  

  return (
    <>
      <Routes>
        {/* Main layout routes */}
        <Route path="/" element={<Layout  />}>
          <Route path="quotations" element={<Quotations />} />
          <Route path="logins" element={<Register />} />
          <Route path="templates" element={<Templetes />} />
          <Route path="viewhistory" element={<ViewHistory />} />
        </Route>

        {/* Admin routes (unprotected) */}
        <Route path="/admin" element={<   AdminLayout user={user} />}>
          <Route path="dashboard" element={user ? <Dashboard  /> : <Register/>} />
          <Route path="profile" element={<Adminprofile />} />
          <Route path="clients" element={<AdminClient />} />
        </Route>

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <ToastContainer />
    </>
  );
}

export default App;
