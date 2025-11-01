import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" })
  const navigate = useNavigate()

  function handlechanges(p) {
    setForm({ ...form, [p.target.name]: p.target.value });
  }

  function handleSubmit(p) {
    p.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      alert("please fill all fields")
      return;
    }

    const newUser = { ...form, id: Date.now() };
    const existing = JSON.parse(localStorage.getItem("addedUsers")) || [];
    localStorage.setItem("addedUsers", JSON.stringify([...existing, newUser]));

    alert("User added successfully")
    navigate("/users")
  }

  return (
    <div className="live">
      <h3>Add User</h3>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handlechanges}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handlechanges}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handlechanges}
        />

        <button type="submit" className="btn"> Add User </button>


      </form>
    </div>
  );
}
