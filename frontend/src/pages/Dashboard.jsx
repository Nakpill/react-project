
import { useEffect, useState } from "react";
import api from "../api/api";

export default function Dashboard() {
const [user, setUser] = useState(null);
const [medecine, setmedecine] = useState([]);

const [stats, setStats] = useState({
  totalMedicines: 0,
  totalStockIn: 0,
  totalSales: 0,
  totalRevenue: 0,
});

useEffect(() => {
  loadStats();
}, []);

const loadStats = async () => {
  const res = await api.get("/stats");
  setStats(res.data);
};

useEffect(() => {
fetchDashboard();
fetchmedecine();
}, []);

async function fetchDashboard() {
const token = localStorage.getItem("token");

const res = await api.get("/dashboard", {
  headers: {
    Authorization: "Bearer " + token
  }
});

setUser(res.data.user);

}

async function fetchmedecine() {
const token = localStorage.getItem("token");

const res = await api.get("/medecine", {
  headers: {
    Authorization: "Bearer " + token
  }
});

setmedecine(res.data);

}

return (
<div className="container">
<h1>Dashboard</h1>
  {user && (
    <div className="card">



    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

  <div className="bg-blue-500 text-white p-5 rounded-lg shadow">
    <h3>Total Medicines</h3>
    <p className="text-3xl font-bold">
      {stats.totalMedicines}
    </p>
  </div>

  <div className="bg-green-500 text-white p-5 rounded-lg shadow">
    <h3>Stock Entries</h3>
    <p className="text-3xl font-bold">
      {stats.totalStockIn}
    </p>
  </div>

  <div className="bg-purple-500 text-white p-5 rounded-lg shadow">
    <h3>Total Sales</h3>
    <p className="text-3xl font-bold">
      {stats.totalSales}
    </p>
  </div>

  <div className="bg-orange-500 text-white p-5 rounded-lg shadow">
    <h3>Total Revenue</h3>
    <p className="text-3xl font-bold">
      {stats.totalRevenue} RWF
    </p>
  </div>

</div>


  
      <h2>{user.username}</h2>
    </div>
  )}

  <div className="medecine">
    {medecine.map((p) => (
      <div key={p.medecine_id} className="medecine-card">
        <h3>{p.medecineName}</h3>
        <p>$ {p.buyingPrice}</p>
      </div>
    ))}
  </div>
</div>
);
}
