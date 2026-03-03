import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to={"/"}>Feed</Link>
        <Link to={"/profile"}>Profile</Link>
      </nav>
      <Outlet />
    </div>
  );
};

export default Layout;
