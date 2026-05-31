
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Medecine from "./pages/Medecine";
import StockIn from "./pages/StockIn";
import Sales from "./pages/Sales";

 function App() {
return (
<div>
<Navbar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/users" element={<Users />} />
    <Route path="/medecine" element={<Medecine />} />
    <Route path="/stockin" element={<StockIn />} />
    <Route path="/sales" element={<Sales />} />

    
  </Routes>
</div>
);
}
export default App
