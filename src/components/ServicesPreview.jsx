import React from "react";
import { useSelector } from "react-redux";

export default function ServicesPreview() {
  const services = useSelector(s => s.services);
  return (
    <ul className="space-y-2">
      {services.map(s => (
        <li key={s.id} className="text-sm text-gray-700">{s.name}</li>
      ))}
    </ul>
  );
}
