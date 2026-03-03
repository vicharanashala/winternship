import { Link, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
// import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <div>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to={"/"}>login</Link>
        <Link to={"/profile"}>Profile</Link>
        <Link to={"/dashboard"}>Dashboard</Link>
      </nav>

      <Routes>
        {/* <Route path="/" element={<Layout />}> */}
        <Route path="/" element={<Login />} />

        <Route path="/profile" element={<Profile />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        {/* </Route> */}

        {/* <Route path="/profile" element={<Profile />} /> */}
      </Routes>
    </div>
  );
};

export default App;
