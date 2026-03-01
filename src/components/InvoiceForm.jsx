import { useState } from "react";

export default function InvoiceForm({ onSave }) {
  const [form, setForm] = useState({ client: "", amount: "", date: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.client || !form.amount || !form.date) {
      alert("Please fill all fields");
      return;
    }

    onSave({
      id: "INV-" + Date.now(),
      client: form.client,
      amount: Number(form.amount),
      date: form.date,
      status: "Pending",
    });

    setForm({ client: "", amount: "", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
      <h2 className="text-lg font-semibold mb-4">Add Invoice</h2>
      <div className="grid grid-cols-3 gap-3">
        <input
          name="client"
          placeholder="Client Name"
          value={form.client}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>
      <button type="submit" className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
        Save Invoice
      </button>
    </form>
  );
}