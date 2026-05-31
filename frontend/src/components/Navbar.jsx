
import { Link, useNavigate } from "react-router-dom";

 function Navbar() {
const nav = useNavigate();
const token = localStorage.getItem("token");

const logout = () => {
localStorage.removeItem("token");
nav("/login");
};

return (
<div className="navbar">
<h2 className="logo">PHARMACY</h2>
  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>


    {token && (
      <>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/users">Users</Link>
         <Link to="/medecine"> Medecine</Link>
         <Link to="/stockin">Stock In</Link>
         <Link to="/sales">Sales</Link>
        <button onClick={logout}>Logout</button>
      </>
    )}
  </div>
</div>
);
}
export default Navbar