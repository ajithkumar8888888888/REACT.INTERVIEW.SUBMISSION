

import React, { useState, useEffect }  from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function editusers() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", phone: "" })

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((call) => setUser(call.data))
      .catch((notcall) => console.error(notcall));
  }, [id]);

function handlechanges(p) {
    setUser({...user, [p.target.name]: p.target.value })
}

  function handleSubmit(p) {
    p.preventDefault();
    alert("User updated locally!");
    navigate("/users");
  }

  return (
    <div className="live">
      <h3>Edit User</h3>
      <form className="form" onSubmit={handleSubmit}>
        <input name="name" value={user.name} onChange={handleChange} />
        <input name="email" value={user.email} onChange={handleChange} />
        <input name="phone" value={user.phone} onChange={handleChange} />
        <button type="submit" className="btn">Save</button>
      </form>
    </div>
  );
}
