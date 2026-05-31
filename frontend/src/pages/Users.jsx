
import { useEffect, useState } from "react";
import api from "../api/api";

export default function Users() {
const [users, setUsers] = useState([]);

useEffect(() => {
fetchUsers();
}, []);

async function fetchUsers() {
const token = localStorage.getItem("token");

const res = await api.get("/users", {
  headers: {
    Authorization: "Bearer " + token
  }
});

setUsers(res.data);

}

return (
<div className="container">
<h1>Users</h1>

  {users.map((u) => (
    <div key={u.id} className="card">
      <p>{u.username}</p>
    </div>
  ))}
</div>

);
}
