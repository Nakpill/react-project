import { useEffect, useState } from "react";
import api from "../api/api";

export default function Sales() {
  const [medecines, setMedecines] = useState([]);
  const [sales, setSales] = useState([]);

  const [form, setForm] = useState({
    medecine_id: "",
    sellingPrice: "",
    soldQuantinty: "",
    saleDate: ""
  });

  const totalPrice =
    form.sellingPrice && form.soldQuantinty
      ? form.sellingPrice * form.soldQuantinty
      : 0;

  /* LOAD MEDICINES */
  const loadMedecines = async () => {
    const res = await api.get("/medecine");
    setMedecines(res.data);
  };

  /* LOAD SALES */
  const loadSales = async () => {
    const res = await api.get("/sales");
    setSales(res.data);
  };

  useEffect(() => {
    loadMedecines();
    loadSales();
  }, []);

  /* HANDLE INPUT */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* SUBMIT SALE */
  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/sales", {
      ...form,
      totalPrice
    });

    alert("Sale added successfully");

    setForm({
      medecine_id: "",
      sellingPrice: "",
      soldQuantinty: "",
      saleDate: ""
    });

    loadSales();
  };

  return (
  <div className="p-6">

    {/* FORM */}
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl bg-white p-6 rounded shadow grid gap-3 text-black mb-6"
    >
      <h2 className="text-xl font-bold mb-2">Add Sale</h2>

      <select
        name="medecine_id"
        value={form.medecine_id}
        onChange={handleChange}
        className="border p-2"
      >
        <option value="">Select Medicine</option>
        {medecines.map((m) => (
          <option key={m.medecine_id} value={m.medecine_id}>
            {m.medecineName}
          </option>
        ))}
      </select>

      <input
        name="sellingPrice"
        placeholder="Selling Price"
        value={form.sellingPrice}
        onChange={handleChange}
        className="border p-2"
      />

      <input
        name="soldQuantinty"
        placeholder="Quantity"
        value={form.soldQuantinty}
        onChange={handleChange}
        className="border p-2"
      />

      <input
        type="date"
        name="saleDate"
        value={form.saleDate}
        onChange={handleChange}
        className="border p-2"
      />

      <div className="font-bold">
        Total: {totalPrice}
      </div>

      <button className="bg-green-500 text-white p-2 rounded">
        Add Sale
      </button>
    </form>

    {/* TABLE BELOW */}
    <div className="overflow-x-auto ">
      <table className="w-full border border-gray-300 shadow-lg h-24">
        <thead>
          <tr className="bg-gray-800 text-white h-[50px]">
            <th>Medicine</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((s) => (
            <tr key={s.sale_id} className="text-center-black hover:bg-green-100 hover:text-black transition duration-300 text-center h-[50px]">
              <td>{s.medecineName}</td>
              <td>{s.sellingPrice}</td>
              <td>{s.soldQuantinty}</td>
              <td>{s.totalPrice}</td>
              <td>{s.saleDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

  </div>
);
  
}