import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        borderBottom: "1px solid #eee",
      }}
    >
      <div>
        <strong>PM</strong> — Project Management
      </div>
      <div>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </div>
    </nav>
  );
}
