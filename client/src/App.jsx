import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { Home } from "./pages/Home.jsx";
import { Login } from "./pages/Login.jsx";
import { Register } from "./pages/Register.jsx";
import { AboutEwaste } from "./pages/AboutEwaste.jsx";
import { WhyChooseUs } from "./pages/WhyChooseUs.jsx";
import { HowItWorks } from "./pages/HowItWorks.jsx";
import { Categories } from "./pages/Categories.jsx";
import { SustainabilityInsights } from "./pages/SustainabilityInsights.jsx";
import { Contact } from "./pages/Contact.jsx";
import { AdminDashboard } from "./pages/dashboards/AdminDashboard.jsx";
import { ProposerDashboard } from "./pages/dashboards/ProposerDashboard.jsx";
import { UserDashboard } from "./pages/dashboards/UserDashboard.jsx";
import { useAuth } from "./context/AuthContext.jsx";

const ProtectedRoute = ({ roles, children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

export const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutEwaste />} />
        <Route path="/why-choose-us" element={<WhyChooseUs />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/insights" element={<SustainabilityInsights />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/proposer"
          element={
            <ProtectedRoute roles={["proposer", "admin"]}>
              <ProposerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["user", "proposer", "admin"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
};
