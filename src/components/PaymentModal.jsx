import { useState } from "react";

export default function PaymentModal({ invoice, onSave, onClose }) {
  const [amount, setAmount] = useState(invoice.amount);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ invoiceId: invoice.id, amount });
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-lg font-bold mb-4">Record Payment</h2>
        <p className="mb-2">Invoice: {invoice.id}</p>
        <p className="mb-4">Client: {invoice.client}</p>

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="border p-2 w-full rounded mb-4"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}