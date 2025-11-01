import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);


  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  function handleDelete(id) {
    if (confirm("Delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  }

  return (
    <div className="page">
      <h3>User List</h3>
      {users.length === 0 ? (
        <p>loading users....</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>
                  <Link to={`/edit-user/${u.id}`} className="btn">Edit</Link>
                  <button onClick={() => handleDelete(u.id)} className="btn danger">
                    delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
