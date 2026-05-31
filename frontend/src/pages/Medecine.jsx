
import { useEffect, useState } from "react";
import api from "../api/api";

export default function Medecine() {
const [medecine, setmedecine] = useState([]);

const [form, setForm] = useState({
  medecineName: "",
  category: "",
  quantity: "",
  buyingPrice: "",
  totalPrice: ""
});

const [editingId, setEditingId] = useState(null);

const totalPrice =
Number(form.quantity || 0)*
Number(form.buyingPrice || 0);

const token = localStorage.getItem("token");

const headers = {
  headers: {
    Authorization: "Bearer " + token,
  },
};

useEffect(() => {
  fetchmedecine();
}, []);

/* ================= FETCH ================= */
const fetchmedecine = async () => {
  try {
    const res = await api.get("/medecine", headers);
    setmedecine(res.data);
  } catch (err) {
    console.log(err);
  }
};

/* ================= INPUT ================= */

const handleChange = (e) => {
  const { name, value } = e.target;

  const updatedForm = {
    ...form,
    [name]: value,
  };

  if (
    name === "quantity" ||
    name === "buyingPrice"
  ) {
    updatedForm.totalPrice =
      (Number(updatedForm.quantity) || 0) *
      (Number(updatedForm.buyingPrice) || 0);
  }

  setForm(updatedForm);
};

/* ================= ADD / UPDATE ================= */
const submitmedecine = async (e) => {
  e.preventDefault();

  const payload = {
    medecineName: form.medecineName,
    category: form.category,
    quantity: Number(form.quantity),
    buyingPrice: Number(form.buyingPrice),
    totalPrice:totalPrice,

  };

  try {
    if (editingId) {
      await api.put("/medecine/" + editingId, payload, headers);
      setEditingId(null);
    } else {
      await api.post("/medecine", payload, headers);
    }

    setForm({
      medecineName: "",
      category: "",
      quantity: "",
      buyingPrice: "",
      totalPrice: ""
    });

    fetchmedecine();
  } catch (err) {
    console.log(err);
  }
};

/* ================= EDIT ================= */
const editmedecine = (medecine) => {
  setEditingId(medecine.medecine_id);
  setForm({
    medecineName: medecine.medecineName,
    category: medecine.category,
    quantity: medecine.quantity,
    buyingPrice: medecine.buyingPrice,
    totalPrice: medecine.totalPrice
  });
};

/* ================= DELETE ================= */
const deletemedecine = async (medecine_id) => {
  try {
    await api.delete("/medecine/" + medecine_id, headers);
    fetchmedecine();
  } catch (err) {
    console.log(err);
  }
};

/* ================= STOCK IN ================= */
const stockIn = async (medecine) => {
  try {
    await api.put(
      "/medecine/" + medecine.medecine_id,
      {
        medecineName: medecine.medecineName,
        category: medecine.category,
        quantity: Number(medecine.quantity) + 1,
        buyingPrice: medecine.buyingPrice,
        totalPrice: medecine.totalPrice,

      },
      headers
    );

    fetchmedecine();
  } catch (err) {
    console.log(err);
  }
};

/* ================= STOCK OUT ================= */
const stockOut = async (medecine) => {
  if (medecine.quantity <= 0) return;

  try {
    await api.put(
      "/medecine/" + medecine.medecine_id,
      {
        medecineName: medecine.medecineName,
        category: medecine.category,
        quantity: Number(medecine.quantity) - 1,
        buyingPrice: medecine.buyingPrice,
        totalPrice: medecine.totalPrice,

      },
      headers
    );

    fetchmedecine();
  } catch (err) {
    console.log(err);
  }
};

return (
  <div className="p-5">
    <h1 className="text-3xl font-bold mb-5">Medecines</h1>

    {/* FORM */}
    <form
      onSubmit={submitmedecine}
      className="flex flex-wrap gap-3 mb-5 text-black"
    >
      <input
        type="text"
        name="medecineName"
        placeholder="medecineName"
        value={form.medecineName}
        onChange={handleChange}
        className="border p-2 rounded"
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        className="border p-2 rounded"
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={form.quantity}
        onChange={handleChange}
        className="border p-2 rounded"
      />

      <input
        type="number"
        name="buyingPrice"
        placeholder="buyingPrice"
        value={form.buyingPrice}
        onChange={handleChange}
        className="border p-2 rounded"
      />

     <input
       type="number"
       name="totalPrice"
       placeholder="totalPrice"
       value={form.totalPrice}
       readOnly
       className="border p-2 rounded bg-gray-100"
    />
      

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {editingId ? "Update medecine" : "Add medecine"}
      </button>
    </form>

    {/* TABLE */}
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300 shadow-lg">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-3 border">ID</th>
            <th className="p-3 border">medecineName</th>
            <th className="p-3 border">Category</th>
            <th className="p-3 border">Quantity</th>
            <th className="p-3 border">buyingPrice</th>
            <th className="p-3 border">totalPrice</th>
            <th className="p-3 border">Stock</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {medecine.map((medecine) => (
            <tr
              key={medecine.medecine_id}
              className="text-center-black hover:bg-green-100 hover:text-black transition duration-300"
            >
              <td className="p-3 border">{medecine.medecine_id}</td>
              <td className="p-3 border">{medecine.medecineName}</td>
              <td className="p-3 border">{medecine.category}</td>
              <td className="p-3 border">{medecine.quantity}</td>
              <td className="p-3 border">{medecine.buyingPrice}</td>
              <td className="p-3 border">{medecine.totalPrice}</td>


              {/* STOCK */}
              <td className="p-3 border space-x-2">
                <button
                  onClick={() => stockIn(medecine)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => stockOut(medecine)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  -
                </button>
              </td>

              {/* ACTIONS */}
              <td className=" text-center p-3 border space-x-2">
                <button
                  onClick={() => editmedecine(medecine)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deletemedecine(medecine.medecine_id)}
                  className="bg-black text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}
