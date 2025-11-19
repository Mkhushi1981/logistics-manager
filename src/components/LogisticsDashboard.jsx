import { Link } from "react-router-dom";
import React from "react";
import { useSelector } from "react-redux";
import { Card, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import {
  Menu,
  Search,
  Bell,
  Truck,
  ClipboardList,
  Package,
  ListChecks,
  MapPin,
} from "lucide-react";
import Overview from "./Overview";
import JobsTable from "./JobsTable";
import Kanban from "./Kanban";
import ServicesPreview from "./ServicesPreview";
import Jobs from "../pages/Jobs";
import Tasks from "../pages/Tasks";
import Services from "../pages/Services";
import SubServices from "../pages/SubServices";

export default function LogisticsDashboardWithRedux() {
  return (
    <div className="min-h-screen bg-[#F6F8FA] flex">
      <aside className="w-72 bg-[#1B2A41] text-white p-6 space-y-6 hidden md:block rounded-r-3xl shadow-2xl">
        <h2 className="text-2xl font-bold">Logistics Pro</h2>
       
        <nav className="space-y-4 text-gray-200">
          <Link to="/" className="hover:text-white block">
            Dashboard
          </Link>
          <Link to="/services" className="hover:text-white block">
            Services
          </Link>
          <Link to="/sub-services" className="hover:text-white block">
            Sub Services
          </Link>
          <Link to="/jobs" className="hover:text-white block">
            Jobs
          </Link>
          <Link to="/tasks" className="hover:text-white block">
            Task Manager
          </Link>
        </nav>
      </aside>

      <div className="flex-1 p-6 space-y-8">
        <header className="flex items-center justify-between bg-white shadow-sm rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <Menu className="md:hidden" />
            <input
              type="text"
              placeholder="Search services, jobs..."
              className="border rounded-xl p-2 w-64"
            />
            <Button className="rounded-xl flex gap-2">
              <Search size={18} /> Search
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <Bell />
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          </div>
        </header>

        <Overview />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <JobsTable />
            <Kanban />
          </div>

          <div className="space-y-6">
            <Card className="rounded-3xl shadow-lg border bg-white h-[300px]">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Live Route Map</h3>
                <div className="w-full h-[200px] bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
                  Map Placeholder
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-lg border bg-white">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Services</h3>
                <ServicesPreview />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
