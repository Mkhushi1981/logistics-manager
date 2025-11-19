import React from "react";
import { useSelector } from "react-redux";
import { Card } from "./ui/Card";
import { CardContent } from "./ui/Card";

export default function Overview() {
  const services = useSelector(s => s.services);
  const subServices = useSelector(s => s.subServices);
  const jobs = useSelector(s => s.jobs);
  const tasks = useSelector(s => s.tasks);
  const totalTasks = Object.values(tasks).reduce((acc, arr) => acc + arr.length, 0);

  const cards = [
    { label: "Total Services", value: services.length },
    { label: "Sub Services", value: subServices.length },
    { label: "Active Jobs", value: jobs.length },
    { label: "Total Tasks", value: totalTasks },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map((c, i) => (
        <Card className="rounded-3xl shadow-lg border bg-white" key={i}>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">{c.label}</p>
              <h2 className="text-3xl font-bold">{c.value}</h2>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
