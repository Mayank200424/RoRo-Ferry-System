import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CompanyProfile = () => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    contactNumber: "",
  });

  
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("companyToken");
      if (!token) {
        toast.error("You must log in first!");
        return;
      }

      const res = await axios.get("http://localhost:5000/api/company/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCompany(res.data.company);
      setFormData({
        name: res.data.company.name || "",
        city: res.data.company.city || "",
        contactNumber: res.data.company.contactNumber || "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

 
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("companyToken");
      if (!token) {
        toast.error("You must log in first!");
        return;
      }

      const res = await axios.patch(
        "http://localhost:5000/api/company/update-profile", 
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(res.data.message || "Profile updated");
      setEditMode(false);

      await fetchProfile();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-white text-lg">
        Loading profile...
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex justify-center items-center h-screen text-red-400 text-lg">
        No profile data found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 max-w-md w-full text-center transition-all duration-300 hover:scale-[1.02]">
        <div className="flex justify-center">
          <img
            src={`http://localhost:5000${company.logo}`}
            alt="Company Logo"
            className="h-28 w-28 object-cover rounded-full border-4 border-purple-500 shadow-lg mb-4"
          />
        </div>

        {editMode ? (
          <>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Company Name"
              className="w-full mb-3 p-2 rounded-lg border border-gray-300"
            />
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              className="w-full mb-3 p-2 rounded-lg border border-gray-300"
            />
            <input
              type="text"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Contact Number"
              className="w-full mb-3 p-2 rounded-lg border border-gray-300"
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow-lg transition-all duration-300"
              >
                Save
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg shadow-lg transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-purple-400">{company.name}</h1>
            <p className="text-gray-300 text-sm mb-6">{company.email}</p>

            <div className="space-y-3 text-left">
              <p>
                <span className="font-semibold text-gray-200">City:</span>{" "}
                <span className="text-gray-300">{company.city}</span>
              </p>
              <p>
                <span className="font-semibold text-gray-200">Contact:</span>{" "}
                <span className="text-gray-300">{company.contactNumber}</span>
              </p>
            </div>

            <div className="mt-6">
              <button
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg shadow-lg transition-all duration-300"
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CompanyProfile;
