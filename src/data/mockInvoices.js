let invoices = [
  { id: "INV-001", client: "ABC School", amount: 45000, status: "Pending", date: "2026-02-16" },
  { id: "INV-002", client: "XYZ Clinic", amount: 12000, status: "Paid", date: "2026-02-15" },
];

let payments = [];

export const getInvoices = async () => Promise.resolve([...invoices]);
export const addInvoice = async (invoice) => { invoices.push(invoice); return Promise.resolve(invoice); };
export const updateInvoice = async (id, updates) => { 
  const idx = invoices.findIndex(i=>i.id===id); if(idx!==-1) invoices[idx] = {...invoices[idx], ...updates}; 
  return Promise.resolve(invoices[idx]);
};
export const deleteInvoice = async (id) => { invoices = invoices.filter(i=>i.id!==id); return Promise.resolve(); };
export const sendReminder = async (id, channel="whatsapp") => { console.log(`Reminder sent for ${id} via ${channel}`); return Promise.resolve({success:true, channel}); };
export const recordPayment = async (payment) => { payments.push(payment); const idx = invoices.findIndex(i=>i.id===payment.invoiceId); if(idx!==-1) invoices[idx].status="Paid"; return Promise.resolve(payment); };
export const getPayments = async ()=>Promise.resolve([...payments]);
export const getDashboardMetrics = async ()=>{
  const totalOutstanding = invoices.filter(i=>i.status!=="Paid").reduce((s,i)=>s+i.amount,0);
  const totalPaid = invoices.filter(i=>i.status==="Paid").reduce((s,i)=>s+i.amount,0);
  const overdueCount = invoices.filter(i=>i.status!=="Paid" && new Date(i.date)<new Date(Date.now()-7*24*60*60*1000)).length;
  return Promise.resolve({ totalOutstanding, totalPaid, overdueCount, totalInvoices: invoices.length });
};