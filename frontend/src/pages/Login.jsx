
import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/login", form);

      localStorage.setItem("token", res.data.token);

      nav("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <form onSubmit={login} className="form">
        <h1>Login</h1>

        <input name="username" onChange={handleChange} placeholder="Username" />
        <input name="password" type="password" onChange={handleChange} placeholder="Password" />

        <button>Login</button>
      </form>
    </div>
  );
}
