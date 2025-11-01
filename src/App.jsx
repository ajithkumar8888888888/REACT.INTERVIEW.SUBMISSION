import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import UserList from "./UserList.jsx";
import AddUser from "./AddUser.jsx";
import EditUser from "./EditUser.jsx";


export default function App() {
  return (
    <div className="container">
      <nav className="topline" >
        <h3>User Management</h3>
        <div className="nav-links">
          <Link to="/users">User List</Link>
          <Link to="/add-user">Add User</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/add-user" element={<AddUser />} />
        <Route path="/edits-user/:id" element={<EditUser />} />
      </Routes>
    </div>
  );
}
