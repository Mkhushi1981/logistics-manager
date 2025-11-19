import React from "react";
import { useSelector } from "react-redux";
import { Card, CardContent } from "./ui/Card";

export default function JobsTable() {
  const jobs = useSelector(s => s.jobs);
  return (
    <Card className="rounded-3xl shadow-lg border bg-white">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-4">Jobs Overview</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Job</th>
              <th className="p-3">Driver</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{j.title}</td>
                <td className="p-3">{j.driver}</td>
                <td className="p-3">
                  <span className={`px-3 py-1 rounded-xl text-xs ${j.status === "Completed" ? "bg-green-200" : j.status === "In Progress" ? "bg-orange-200" : "bg-red-200"}`}>{j.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
