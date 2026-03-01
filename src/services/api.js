// ==========================
// MOCK DATA
// ==========================
let invoices = [
  { id: "INV-001", client: "ABC School", amount: 45000, status: "Pending", date: "2026-01-12" },
  { id: "INV-002", client: "XYZ Clinic", amount: 12000, status: "Paid", date: "2026-02-15" },
];

let payments = [];

// ==========================
// INVOICE CRUD
// ==========================
export const getInvoices = async () => Promise.resolve([...invoices]);

export const addInvoice = async (invoice) => {
  invoices.push(invoice);
  return Promise.resolve(invoice);
};

export const updateInvoice = async (id, updates) => {
  const idx = invoices.findIndex((i) => i.id === id);
  if (idx !== -1) invoices[idx] = { ...invoices[idx], ...updates };
  return Promise.resolve(invoices[idx]);
};

export const deleteInvoice = async (id) => {
  invoices = invoices.filter((i) => i.id !== id);
  return Promise.resolve();
};

// ==========================
// REMINDERS
// ==========================
export const sendReminder = async (id, channel = "whatsapp") => {
  console.log(`Reminder sent for ${id} via ${channel}`);
  return Promise.resolve({ success: true, channel });
};

// ==========================
// PAYMENTS
// ==========================
export const recordPayment = async (paymentData) => {
  payments.push(paymentData);

  const idx = invoices.findIndex((i) => i.id === paymentData.invoiceId);
  if (idx !== -1) invoices[idx].status = "Paid";

  return Promise.resolve(paymentData);
};

export const getPayments = async () => Promise.resolve([...payments]);

// ==========================
// DASHBOARD METRICS
// ==========================
export const getDashboardMetrics = async () => {
  const totalOutstanding = invoices.filter(i => i.status !== "Paid").reduce((sum, i) => sum + i.amount, 0);
  const totalPaid = invoices.filter(i => i.status === "Paid").reduce((sum, i) => sum + i.amount, 0);
  const overdueCount = invoices.filter(i =>
    i.status !== "Paid" && new Date(i.date) < new Date(Date.now() - 7*24*60*60*1000)
  ).length;

  return Promise.resolve({
    totalOutstanding,
    totalPaid,
    overdueCount,
    totalInvoices: invoices.length,
  });
};