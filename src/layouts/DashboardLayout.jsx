import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Invoices from "../pages/Invoices";
import Payments from "../pages/Payments";
import Reminders from "../pages/Reminders";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-50">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/invoices/*" element={<Invoices />} />
            <Route path="/payments/*" element={<Payments />} />
          <Route path="/reminders/*" element={<Reminders />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}