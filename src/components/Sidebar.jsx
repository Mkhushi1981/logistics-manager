import React from "react";
import { Link, useLocation } from "react-router-dom";

const NavLink = ({ to, children }) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  return (
    <Link to={to} className={`block py-2 px-3 rounded ${active ? "bg-white/10 text-white" : "text-gray-200 hover:text-white hover:bg-white/5"}`}>
      {children}
    </Link>
  );
};

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#1B2A41] text-white p-6 hidden md:block">
      <h2 className="text-2xl font-bold mb-6">Logistics Pro</h2>
      <nav className="space-y-2">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/sub-services">Sub Services</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        <NavLink to="/tasks">Task Manager</NavLink>
      </nav>
    </aside>
  );
}
