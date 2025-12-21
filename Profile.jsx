import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));
    if (stored) setUser(stored);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile updated successfully ✅");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <div className="flex-grow flex flex-col items-center justify-center px-6">
        <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-3xl p-8 shadow-2xl w-full max-w-md text-center">
          <h1 className="text-3xl font-bold text-amber-400 mb-6">
            👤 Your Profile
          </h1>

          <div className="space-y-6">
            <div className="text-left">
              <label className="block text-sm text-amber-400 font-semibold mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="text-left">
              <label className="block text-sm text-amber-400 font-semibold mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex flex-col gap-4 mt-6">
              <button
                onClick={handleSave}
                className="bg-amber-400 text-black font-semibold py-2 rounded-full hover:scale-105 hover:shadow-[0_0_15px_#facc15] transition-all"
              >
                Save Changes
              </button>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white font-semibold py-2 rounded-full hover:bg-red-600 hover:shadow-[0_0_15px_#f87171] transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
