import React from "react";

export default function Navbar() {
  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded bg-gray-100">☰</button>
        <input className="border rounded px-3 py-2 w-72" placeholder="Search services, jobs..." />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full bg-gray-100 w-10 h-10" title="notifications">🔔</button>
        <div className="w-10 h-10 rounded-full bg-gray-300" />
      </div>
    </header>
  );
}
