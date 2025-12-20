import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import {
  collection,
  getDocs,
  orderBy,
  query,
  where,
  Timestamp,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { format } from "date-fns";
import { X, Search, Trash2, Eye, Calendar, RefreshCcw, Download, CreditCard } from "lucide-react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      let constraints = [];
      if (startDate) {
        const s = new Date(startDate);
        s.setHours(0, 0, 0, 0);
        constraints.push(where("orderDate", ">=", Timestamp.fromDate(s)));
      }
      if (endDate) {
        const e = new Date(endDate);
        e.setHours(23, 59, 59, 999);
        constraints.push(where("orderDate", "<=", Timestamp.fromDate(e)));
      }
      constraints.push(orderBy("orderDate", "desc"));
      const q = query(collection(db, "orders"), ...constraints);
      const snap = await getDocs(q);
      setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, [startDate, endDate]);

  // Firestore Update Logic
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { paymentStatus: newStatus });
      setOrders(orders.map(o => o.id === orderId ? { ...o, paymentStatus: newStatus } : o));
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status.");
    }
  };

  const rankMap = {};
  orders.forEach((o, i) => (rankMap[o.id] = i + 1));

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.customer?.name?.toLowerCase().includes(q) ||
      o.customer?.phone?.includes(q) ||
      o.customer?.city?.toLowerCase().includes(q)
    );
  });

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this order?")) return;
    await deleteDoc(doc(db, "orders", id));
    loadOrders();
  };

  // Helper function for Dropdown Colors
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "bg-red-100 text-red-600 border-red-200";
      case "Paid": return "bg-green-100 text-green-600 border-green-200";
      case "Online Payment": return "bg-orange-100 text-orange-600 border-orange-200";
      case "Cash Payment": return "bg-blue-100 text-blue-600 border-blue-200";
      default: return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

 const handleDownloadPDF = (order) => {
  try {
    const doc = new jsPDF();

    // Shop Header
    doc.setFontSize(22);
    doc.setTextColor(220, 38, 38);
    doc.text("CRACKERS SHOP", 14, 20);

    // Invoice Info
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Invoice: ORD-${rankMap[order.id]}`, 14, 30);
    const dateStr = order.orderDate?.toDate ? format(order.orderDate.toDate(), "dd-MM-yyyy") : "N/A";
    doc.text(`Date: ${dateStr}`, 14, 35);

    // Customer Details
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text("Bill To:", 14, 50);
    doc.setFontSize(10);
    doc.text(`${order.customer?.name || "N/A"}`, 14, 58);
    doc.text(`${order.customer?.phone || ""}`, 14, 64);
    doc.text(`${order.customer?.address || ""}, ${order.customer?.city || ""}`, 14, 70);

    // Products Data
    const tableColumn = ["Product", "Price", "Qty", "Total"];
    const tableRows = (order.products || []).map(p => [
      p.name,
      `Rs. ${p.price}`,
      p.qty,
      `Rs. ${p.price * p.qty}`
    ]);

    // IMPORTANT FIX: doc.autoTable(options) ku pathilaaga
    // autoTable(doc, options) endru use seiyavum
    autoTable(doc, {
      startY: 80,
      head: [tableColumn],
      body: tableRows,
      headStyles: { fillColor: [220, 38, 38] },
      theme: 'grid'
    });

    // Total Section
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(`Grand Total: Rs. ${order.total?.toLocaleString()}`, 14, finalY);

    // Save PDF
    doc.save(`Invoice_${rankMap[order.id]}.pdf`);

  } catch (error) {
    console.error("PDF Error:", error);
    alert("PDF generate pannuvathil prachanai!");
  }
};
  return (
    <div className="p-6 lg:p-10 bg-[#f8fafc] min-h-screen font-sans text-black">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Orders Management</h1>
          <p className="text-slate-500 font-medium mt-1">Track and manage your customer orders seamlessly.</p>
        </div>
        <div className="flex gap-3">
           <button onClick={loadOrders} className="p-3.5 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
             <RefreshCcw size={20} className={loading ? "animate-spin" : ""} />
           </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="max-w-7xl mx-auto bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-4 mb-8">
        <div className="relative flex-[2]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            placeholder="Search by ID, Name, Phone or City..."
            className="w-full bg-slate-50 border border-transparent p-3.5 pl-12 rounded-2xl focus:bg-white focus:ring-4 focus:ring-red-50 focus:border-red-200 outline-none transition-all text-slate-800"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-1 gap-3">
          <div className="relative flex-1">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="date" className="w-full bg-slate-50 border border-transparent p-3.5 pl-10 rounded-2xl text-sm focus:bg-white outline-none" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="relative flex-1">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="date" className="w-full bg-slate-50 border border-transparent p-3.5 pl-10 rounded-2xl text-sm focus:bg-white outline-none" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
        </div>
        <button onClick={() => {setSearch(""); setStartDate(""); setEndDate("");}} className="px-6 py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all">Reset</button>
      </div>

      {/* Orders Table */}
      <div className="max-w-7xl mx-auto bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-5 text-xs font-black uppercase  text-slate-600"># ID</th>
                <th className="px-6 py-5 text-xs font-black uppercase  text-slate-600">Customer Info</th>
                <th className="px-6 py-5 text-xs font-black uppercase  text-slate-600 text-center">Status</th>
                <th className="px-6 py-5 text-xs font-black uppercase  text-slate-600 text-center">Items</th>
                <th className="px-6 py-5 text-xs font-black uppercase  text-slate-600">Amount</th>
                <th className="px-6 py-5 text-xs font-black uppercase  text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-red-600"></div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center text-slate-400 font-medium">No orders found.</td>
                </tr>
              ) : (
                filtered.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-5">
                      <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-black italic">
                        ORD-{rankMap[o.id]}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-800">{o.customer?.name}</p>
                      <p className="text-xs text-slate-400 font-medium">{o.customer?.city}</p>
                    </td>

                    {/* PAYMENT STATUS DROPDOWN */}
                    <td className="px-6 py-5 text-center">
                      <select 
                        value={o.paymentStatus || "Pending"}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        className={`text-[10px] font-black uppercase tracking-tighter px-3 py-2 rounded-xl border outline-none cursor-pointer transition-all ${getStatusColor(o.paymentStatus)}`}
                      >
                        <option value="Pending" className="bg-white text-red-600">🔴 Pending</option>
                        <option value="Paid" className="bg-white text-green-600">🟢 Paid</option>
                        <option value="Online Payment" className="bg-white text-orange-600">🟠 Online Payment</option>
                        <option value="Cash Payment" className="bg-white text-blue-600">🔵 Cash Payment</option>
                      </select>
                    </td>

                    <td className="px-6 py-5 text-center">
                      <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold">
                        {o.products?.length} Items
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-lg font-black text-slate-900 font-mono tracking-tighter">₹{o.total?.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setSelectedOrder(o)} className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                          <Eye size={18} />
                        </button>
                        <button onClick={() => handleDelete(o.id)} className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* POPUP: Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl relative overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-slate-900 p-8 text-white relative">
              <button className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all" onClick={() => setSelectedOrder(null)}>
                <X size={20} />
              </button>
              <h2 className="text-2xl font-black italic mb-1 uppercase tracking-tighter italic">Order Summary</h2>
              <p className="text-slate-400 text-sm font-medium">ORD-{rankMap[selectedOrder.id]}</p>
            </div>

            <div className="p-8 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Customer Details</p>
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-slate-800">{selectedOrder.customer?.name}</p>
                    <p className="text-sm text-slate-500 font-medium">{selectedOrder.customer?.phone}</p>
                    <p className="text-sm text-slate-500 font-medium">{selectedOrder.customer?.email}</p>
                    <p className="text-sm text-slate-500 leading-relaxed mt-2">{selectedOrder.customer?.address}, {selectedOrder.customer?.city}</p>
                    <p className="text-sm text-slate-500 font-medium">{selectedOrder.customer?.pincode}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Payment Info</p>
                  <div className={`inline-block px-4 py-2 rounded-2xl border text-xs font-black uppercase mb-3 ${getStatusColor(selectedOrder.paymentStatus)}`}>
                    {selectedOrder.paymentStatus || "Pending"}
                  </div>
                  <p className="text-3xl font-black text-red-600 tracking-tighter mb-2">₹{selectedOrder.total?.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-slate-400">{selectedOrder.orderDate?.toDate ? format(selectedOrder.orderDate.toDate(), "dd MMM yyyy, p") : "N/A"}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Items ({selectedOrder.products?.length})</p>
                <div className="space-y-3">
                  {selectedOrder.products?.map((p, i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                      <div>
                        <p className="font-bold text-slate-800">{p.name}</p>
                        <p className="text-xs text-slate-400 font-medium">Qty: {p.qty} • ₹{p.price}</p>
                      </div>
                      <p className="font-black text-slate-900">₹{(p.price * p.qty).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
               <button className="flex items-center gap-2 text-sm font-bold 
               text-slate-600 hover:text-slate-900 transition-all"
               onClick={() => handleDownloadPDF(selectedOrder)}>
                 <Download size={18} /> Download Bill
               </button>
               <button onClick={() => setSelectedOrder(null)} className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-lg">Close Details</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;