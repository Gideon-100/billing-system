import { useEffect, useState } from "react";
import { getDashboardMetrics } from "../services/api";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({ totalOutstanding: 0, totalPaid: 0, overdueCount: 0, totalInvoices: 0 });

  useEffect(() => {
    getDashboardMetrics().then(setMetrics);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard Page</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white shadow rounded">
          <p className="text-gray-500">Total Outstanding</p>
          <p className="font-bold">KES {metrics.totalOutstanding}</p>
        </div>
        <div className="p-4 bg-white shadow rounded">
          <p className="text-gray-500">Total Paid</p>
          <p className="font-bold">KES {metrics.totalPaid}</p>
        </div>
        <div className="p-4 bg-white shadow rounded">
          <p className="text-gray-500">Overdue Invoices</p>
          <p className="font-bold">{metrics.overdueCount}</p>
        </div>
        <div className="p-4 bg-white shadow rounded">
          <p className="text-gray-500">Total Invoices</p>
          <p className="font-bold">{metrics.totalInvoices}</p>
        </div>
      </div>
    </div>
  );
}
