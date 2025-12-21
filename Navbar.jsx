import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    const userData = JSON.parse(localStorage.getItem("user"));
    if (loggedIn && userData) {
      setUser(userData);
    } else {
      setUser(null);
    }
  }, [location]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const handleHomeClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

return (
  <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-amber-400/20 shadow-xl">
    <div className="w-full px-8 py-5 flex items-center justify-between">

      {/* LEFT — OLD LOGO WITH GREEN DOT */}
      <div
        onClick={handleHomeClick}
        className="flex items-center gap-4 cursor-pointer group"
      >
        <div className="relative">
          <div
            className="w-11 h-11 rounded-xl bg-amber-400 text-black
            flex items-center justify-center text-2xl font-extrabold
            shadow-md"
          >
            $
          </div>

          {/* Green AI dot */}
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
        </div>

        <h1
          className="text-4xl font-extrabold tracking-wide
          bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500
          text-transparent bg-clip-text drop-shadow-[0_0_12px_#facc15]"
        >
          SmartPocket
        </h1>
      </div>

      {/* CENTER — NAV + AI STATUS */}
      <div className="hidden md:flex items-center gap-14">
        <ul className="flex gap-16 text-xl font-semibold text-white">
          <li
            onClick={handleHomeClick}
            className="cursor-pointer hover:text-amber-400 transition"
          >
            Home
          </li>
          <li
            onClick={() => scrollToSection("features")}
            className="cursor-pointer hover:text-amber-400 transition"
          >
            Features
          </li>
          <li
            onClick={() => scrollToSection("about")}
            className="cursor-pointer hover:text-amber-400 transition"
          >
            About
          </li>
        </ul>

        {/* AI Assistance Badge */}
        <div
          className="flex items-center gap-3 px-6 py-2 rounded-full
          bg-amber-400/10 border border-amber-400/30"
        >
          <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
          <span className="text-lg font-medium text-amber-300">
            AI Assistance Active
          </span>
        </div>
      </div>

      {/* RIGHT — LOGIN / PROFILE */}
      {user ? (
        <div
          onClick={() => navigate("/profile")}
          className="w-12 h-12 bg-amber-400 text-black text-xl font-bold
          flex items-center justify-center rounded-full cursor-pointer
          hover:scale-110 hover:shadow-[0_0_20px_#facc15] transition"
          title={user.name}
        >
          {user.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="bg-amber-400 text-black px-8 py-3 text-lg
          rounded-full font-bold hover:scale-110
          hover:shadow-[0_0_20px_#facc15] transition"
        >
          Login
        </button>
      )}

    </div>
  </nav>
);

}

