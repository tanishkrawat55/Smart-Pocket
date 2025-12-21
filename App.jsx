import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import AboutSection from "./components/AboutSection";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";
import TrackExpenses from "./pages/TrackExpenses";
import SetBudgets from "./pages/SetBudgets";
import FinancialInsights from "./pages/FinancialInsights";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <Router>
      {/* 🧭 Navbar fixed at top for all pages */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* 🌐 Main content area with padding to avoid overlap with navbar */}
      <div className="pt-20 pb-32 bg-black min-h-screen text-white transition-all duration-500">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <FeaturesSection />
                <AboutSection />
              </>
            }
          />
          <Route path="/expenses" element={<TrackExpenses />} />
          <Route path="/budget" element={<SetBudgets />} />
          <Route path="/insights" element={<FinancialInsights />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>

      {/* 💬 Floating Chatbot + Footer persistent across all pages */}
      <Chatbot />
      <Footer />
    </Router>
  );
}
