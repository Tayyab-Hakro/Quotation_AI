import React, { useEffect, useState } from "react";
import axios from "axios";

axios.defaults.withCredentials = true;

function UserProfileClone() {
  const [profile, setProfile] = useState(null);
  const [firstName, setFirstName] = useState("Brown");
  const [lastName, setLastName] = useState("Martin");
  const [mobileNumber, setMobileNumber] = useState("0806 123 7890");
  const [gender, setGender] = useState("Male");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:3000/admin/api/getadminprofile");

        if (res.data.success && res.data.data) {
          const fetchedData = res.data.data;
          setProfile(fetchedData);

          const nameParts = fetchedData.username
            ? fetchedData.username.split(" ")
            : ["Admin", "User"];
          setFirstName(nameParts[0] || "Admin");
          setLastName(
            nameParts.length > 1 ? nameParts.slice(1).join(" ") : "User"
          );
        } else {
          setError(res.data.message || "Failed to fetch profile");
        }
      } catch (err) {
        console.error("Fetch profile error:", err);
        setError("Server error: Could not connect or receive data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSaveSuccess(true);
    setIsSaving(false);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold text-gray-600">
          Loading profile data...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="p-4 text-white bg-red-600 rounded-lg shadow-md">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-white">

      {/* Sidebar */}
      <aside className="flex flex-col justify-between w-64 p-6 border-r border-gray-200">
        <div>

          {/* Sidebar Header (Image Removed) */}
          <div className="flex items-center mb-10">
            <div className="w-10 h-10 mr-3 bg-gray-300 rounded-full"></div>
            <div>
              <p className="text-sm font-semibold leading-none text-gray-900">
                {firstName} {lastName}
              </p>
              <p className="text-xs text-gray-500">
                {profile?.email || "loading..."}
              </p>
            </div>
          </div>

          <nav className="space-y-1">
            <a
              href="#"
              className="flex items-center justify-between p-3 text-sm font-semibold text-blue-600 rounded-lg bg-blue-50"
            >
              My Profile
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>

            {["Settings", "Notifications", "FAQ", "About App"].map((item) => (
              <a
                key={item}
                href="#"
                className="flex items-center justify-between p-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
              >
                {item}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <a
            href="#"
            className="flex items-center p-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50"
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
            Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-white">
        <form onSubmit={handleSaveChanges} className="max-w-4xl mx-auto">

          {/* Profile Photo Section (Image Removed) */}
          <div className="flex items-center pb-6 mb-10 border-b border-gray-100">
            <div className="w-32 h-32 mr-10 bg-gray-300 border border-gray-300 rounded-full shadow-md"></div>

            <div>
              <button
                type="button"
                className="px-4 py-2 text-sm font-medium text-blue-600 transition duration-150 border border-blue-600 rounded-lg hover:bg-blue-50"
              >
                Upload new photo
              </button>
              <p className="mt-2 text-xs text-gray-500">
                At least 800x800 px recommended. <br />
                JPG or PNG is allowed
              </p>
            </div>
          </div>

          {/* Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

            <div className="col-span-1">
              <label className="block mb-1 text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="col-span-1">
              <label className="block mb-1 text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="col-span-1">
              <label className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="text"
                value={profile?.email}
                disabled
                className="w-full p-3 text-gray-600 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div className="col-span-1">
              <label className="block mb-1 text-sm font-medium text-gray-700">Mobile Number</label>
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="col-span-2 mt-2">
              <label className="block mb-2 text-sm font-medium text-gray-700">Gender</label>
              <div className="flex space-x-4">
                {["Male", "Female"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-2 px-6 text-sm font-medium border rounded-full ${
                      gender === g
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-start pt-6 mt-10 border-t border-gray-100">
            <button
              type="submit"
              disabled={isSaving}
              className={`py-3 px-12 text-white font-semibold rounded-lg text-lg shadow-lg ${
                isSaving ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>

            {saveSuccess && (
              <p className="flex items-center ml-4 font-medium text-green-600">
                ✔ Changes saved!
              </p>
            )}
          </div>

        </form>
      </main>
    </div>
  );
}

export default UserProfileClone;
