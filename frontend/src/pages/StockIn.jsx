import { useEffect, useState } from "react";
import api from "../api/api";

export default function StockIn() {
  const [medicines, setMedicines] = useState([]);
  const [stock, setStock] = useState([]);
  const [form, setForm] = useState({
    medecine_id: "",
    supplierName: "",
    stockDate: "",
    stockQuantinty: ""
  });

  // load medicines
  useEffect(() => {
    api.get("/medecine").then((res) => setMedicines(res.data));
    loadStock();
  }, []);

  const loadStock = () => {
    api.get("/stockin").then((res) => setStock(res.data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
  await api.post("/stockin", form);

  alert("Stock added");

  loadStock();

} catch (err) {
  console.log(err.response?.data);
}

    alert("Stock added");

    setForm({
      medecine_id: "",
      supplierName: "",
      stockDate: "",
      stockQuantinty: ""
    });

    loadStock();
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-bold mb-4">Stock In</h2>

      {/* FORM */}
      <form onSubmit={submit} className="grid gap-3 max-w-md text-black">

        <select
          name="medecine_id"
          value={form.medecine_id}
          onChange={handleChange}
          className="border p-2"
        >
          <option value="">Select Medicine</option>
          {medicines.map((m) => (
            <option key={m.medecine_id} value={m.medecine_id}>
              {m.medecineName}
            </option>
          ))}
        </select>

        <input
          name="supplierName"
          placeholder="Supplier Name"
          className="border p-2"
          value={form.supplierName}
          onChange={handleChange}
        />

        <input
          type="date"
          name="stockDate"
          className="border p-2"
          value={form.stockDate}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stockQuantinty"
          placeholder="Quantity"
          className="border p-2"
          value={form.stockQuantinty}
          onChange={handleChange}
        />

        <button className="bg-green-500 text-white p-2">
          Add Stock
        </button>
      </form>

      <br></br>

      {/* TABLE */}
      <table className="w-full border border-gray-300 shadow-lg">
        <thead>
          <tr className="bg-gray-800 text-white h-[50px]">
            <th>Medicine</th>
            <th>Supplier</th>
            <th>Date</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {stock.map((s) => (
            <tr key={s.stock_in_id} className="text-center-black hover:bg-green-100 hover:text-black transition duration-300 text-center h-[50px]">
              <td>{s.medecineName}</td>
              <td>{s.supplierName}</td>
              <td>{s.stockDate}</td>
              <td>{s.stockQuantinty}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}