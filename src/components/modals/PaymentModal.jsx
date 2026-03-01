import { useState } from "react";

const PaymentModal = ({ invoice, onSave, onClose }) => {
  const [amount, setAmount] = useState(invoice.amount || "");
  const [method, setMethod] = useState("M-Pesa");
  const [reference, setReference] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      invoiceId: invoice.id,
      amount: Number(amount),
      method,
      reference,
      date: new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 shadow-xl">
        <h2 className="text-xl font-bold mb-4">Record Payment</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Amount */}
          <div>
            <label className="block text-sm font-medium">Amount</label>
            <input
              className="w-full border rounded p-2"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {/* Method */}
          <div>
            <label className="block text-sm font-medium">Method</label>
            <select
              className="w-full border rounded p-2"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option>M-Pesa</option>
              <option>Cash</option>
              <option>Bank</option>
            </select>
          </div>

          {/* Reference */}
          <div>
            <label className="block text-sm font-medium">Reference</label>
            <input
              className="w-full border rounded p-2"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Transaction Code"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              className="px-4 py-2 bg-gray-400 text-white rounded"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
