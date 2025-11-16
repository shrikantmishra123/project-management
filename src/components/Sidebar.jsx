import { NavLink } from "react-router-dom";
export default function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: "block",
    padding: "12px 16px",
    textDecoration: "none",
    color: isActive ? "white" : "#333",
    background: isActive ? "#111827" : "transparent",
  });
  return (
    <aside style={{ padding: 20, borderRight: "1px solid #eee" }}>
      <h3>Menu</h3>
      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>
      <NavLink to="/projects" style={linkStyle}>
        Projects
      </NavLink>
      <NavLink to="/tasks" style={linkStyle}>
        Tasks
      </NavLink>
      <NavLink to="/teams" style={linkStyle}>
        Teams
      </NavLink>
    </aside>
  );
}
