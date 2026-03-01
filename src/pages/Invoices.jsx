import { useEffect, useState } from "react";
import InvoiceForm from "../components/InvoiceForm";
import PaymentModal from "../components/PaymentModal";
import {
  getInvoices,
  addInvoice,
  updateInvoice,
  deleteInvoice,
  sendReminder,
  recordPayment
} from "../services/api";

export default function Invoices() {
  const [invoiceList, setInvoiceList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    try {
      const data = await getInvoices();
      setInvoiceList(data);
    } catch (error) {
      console.error("Error loading invoices:", error);
    }
  };

  const isOverdue = (invoice) =>
    invoice.status !== "Paid" &&
    new Date(invoice.date) < new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const handleAddInvoice = async (invoice) => {
    await addInvoice(invoice);
    setShowForm(false);
    loadInvoices();
  };

  const handleMarkPaid = async (id) => {
    await updateInvoice(id, { status: "Paid" });
    loadInvoices();
  };

  const handleDelete = async (id) => {
    await deleteInvoice(id);
    loadInvoices();
  };

  const handleReminder = async (id) => {
    await sendReminder(id, "whatsapp");
    alert("Reminder sent successfully");
  };

  const handleRecordPayment = async (paymentData) => {
    await recordPayment(paymentData);
    setSelectedInvoice(null);
    loadInvoices();
  };

  return (
    <div className="p-6">
      {/* Page header */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {showForm ? "Close" : "Add Invoice"}
        </button>
      </div>

      {/* Invoice form */}
      {showForm && <InvoiceForm onSave={handleAddInvoice} />}

      {/* Invoice table */}
      <div className="bg-white shadow rounded">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Invoice</th>
              <th className="p-3">Client</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoiceList.map((inv) => (
              <tr key={inv.id} className="border-t">
                <td className="p-3">{inv.id}</td>
                <td className="p-3">{inv.client}</td>
                <td className="p-3">KES {inv.amount}</td>
                <td className="p-3">{inv.date}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      inv.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : isOverdue(inv)
                        ? "bg-orange-100 text-orange-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {inv.status === "Paid"
                      ? "Paid"
                      : isOverdue(inv)
                      ? "Overdue"
                      : "Pending"}
                  </span>
                </td>
                <td className="p-3 flex gap-2 flex-wrap">
                  {inv.status !== "Paid" && (
                    <>
                      <button
                        className="bg-green-600 text-white px-2 py-1 rounded text-sm"
                        onClick={() => handleMarkPaid(inv.id)}
                      >
                        Mark Paid
                      </button>

                      <button
                        className="bg-orange-500 text-white px-2 py-1 rounded text-sm"
                        onClick={() => handleReminder(inv.id)}
                      >
                        Reminder
                      </button>

                      <button
                        className="bg-blue-600 text-white px-2 py-1 rounded text-sm"
                        onClick={() => setSelectedInvoice(inv)}
                      >
                        Record Payment
                      </button>
                    </>
                  )}

                  <button
                    className="bg-red-600 text-white px-2 py-1 rounded text-sm"
                    onClick={() => handleDelete(inv.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment modal */}
      {selectedInvoice && (
        <PaymentModal
          invoice={selectedInvoice}
          onSave={handleRecordPayment}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </div>
  );
}