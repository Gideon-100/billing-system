import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Payment Automation</h2>

      <nav className="flex flex-col gap-3">
        <Link to="/" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
        <Link to="/invoices" className="hover:bg-gray-700 p-2 rounded">Invoices</Link>
        <Link to="/payments" className="hover:bg-gray-700 p-2 rounded">Payments</Link>
        <Link to="/reminders" className="hover:bg-gray-700 p-2 rounded">Reminders</Link>
      </nav>
    </div>
  );
}