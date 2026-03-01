import { useEffect, useState } from "react";

export default function Payments() {
  const [payments, setPayments] = useState([]);

  // 🔹 Mocked data for UI development only
  useEffect(() => {
    const mockPayments = [
      {
        id: 1,
        invoiceId: "INV-001",
        client: "John Doe",
        amount: 15000,
        method: "M-Pesa",
        date: "2026-02-10T10:30:00",
        status: "Completed",
      },
      {
        id: 2,
        invoiceId: "INV-002",
        client: "Acme Corp",
        amount: 8000,
        method: "Bank Transfer",
        date: "2026-02-12T14:10:00",
        status: "Completed",
      },
    ];

    setPayments(mockPayments);
  }, []);

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const today = new Date().toDateString();
  const paymentsToday = payments.filter(
    (p) => new Date(p.date).toDateString() === today
  );

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Payments</h1>
        <p className="text-gray-600">
          Track and manage all recorded payments.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow rounded p-4">
          <p className="text-gray-500 text-sm">Total Revenue</p>
          <h2 className="text-xl font-bold">KES {totalRevenue}</h2>
        </div>

        <div className="bg-white shadow rounded p-4">
          <p className="text-gray-500 text-sm">Total Payments</p>
          <h2 className="text-xl font-bold">{payments.length}</h2>
        </div>

        <div className="bg-white shadow rounded p-4">
          <p className="text-gray-500 text-sm">Payments Today</p>
          <h2 className="text-xl font-bold">{paymentsToday.length}</h2>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Payment ID</th>
              <th className="p-3">Invoice</th>
              <th className="p-3">Client</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Method</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-t">
                <td className="p-3">#{payment.id}</td>
                <td className="p-3">{payment.invoiceId}</td>
                <td className="p-3">{payment.client}</td>
                <td className="p-3">KES {payment.amount}</td>
                <td className="p-3">{payment.method}</td>
                <td className="p-3">
                  {new Date(payment.date).toLocaleString()}
                </td>
                <td className="p-3">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                    {payment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {payments.length === 0 && (
          <p className="p-6 text-gray-500 text-center">
            No payments recorded yet.
          </p>
        )}
      </div>
    </div>
  );
}