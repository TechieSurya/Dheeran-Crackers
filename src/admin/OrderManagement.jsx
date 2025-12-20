// src/admin/OrderManagement.jsx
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
} from "firebase/firestore";
import { format } from "date-fns";
import { X } from "lucide-react";
import { Search } from "lucide-react";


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
      alert("Error loading orders");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, [startDate, endDate]);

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
    alert("Order Deleted!");
    loadOrders();
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen text-gray-700">
      <h1 className="text-3xl font-bold text-blue-950 mb-6">📦 Orders List</h1>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl flex flex-wrap items-center gap-4  mb-6
      border border-gray-200">
        <div className="relative flex-1">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
  <input
    placeholder="Search by Order ID / Name / Phone / City"
    className="border p-2 pl-10 rounded-lg w-full border-gray-200"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

        <input type="date" className="border p-2 rounded-lg" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        <input type="date" className="border p-2 rounded-lg" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        <button onClick={() => {setSearch(""); setStartDate(""); setEndDate("");}} className="px-3 py-2 bg-slate-200 rounded-lg">Reset</button>
      </div>

      <div className="grid grid-cols-8 bg-slate-200 py-3 px-2 font-bold
       rounded-md text-xs uppercase tracking-wide text-slate-700">
        <span>Order ID</span>
        
        <span>Name</span>
        <span>Phone</span>
        <span>City</span>
        <span>Items</span>
        <span>Total</span>
        <span>Action</span>
      </div>

      {loading ? (
        <div className="p-10 flex justify-center">
          <div className="h-8 w-8 border-2 border-red-500 rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center p-6 text-slate-500">No Orders Found</p>
      ) : (
        filtered.map((o) => (
          <div key={o.id} className="grid grid-cols-8 bg-white border py-3 px-2 
          items-center text-sm text-black border-gray-200">
            <span className="font-bold text-green-600">{rankMap[o.id]}</span>
            
            <span>{o.customer?.name}</span>
            <span>{o.customer?.phone}</span>
            <span>{o.customer?.city}</span>
            <span>{o.products?.length}</span>
            <span className="text-red-600 font-bold">₹{o.total?.toFixed(2)}</span>
            <span className="flex gap-3">
              <button className="text-blue-600 underline" onClick={() => setSelectedOrder(o)}>View</button>
              <button className="text-red-600 underline" onClick={() => handleDelete(o.id)}>Delete</button>
            </span>
          </div>
        ))
      )}

      {/* POPUP */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] md:w-[70%] rounded-xl p-6 relative shadow-lg max-h-[90vh] overflow-y-auto">
            <button className="absolute top-3 right-3 text-slate-500" onClick={() => setSelectedOrder(null)}>
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">Order Details</h2>

            <div className="flex justify-between mb-4 border-b border-gray-200 pb-4">
              <div>
                <p className="text-xs text-slate-500">Order No</p>
                <p className="font-mono font-bold">{rankMap[selectedOrder.id]}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Total Amount</p>
                <p className="text-xl font-bold text-red-600">₹{selectedOrder.total?.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Ordered On</p>
                <p className="text-sm font-bold text-slate-700">
                  {selectedOrder.orderDate?.toDate
                    ? format(selectedOrder.orderDate.toDate(), "PPP p")
                    : "N/A"}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg mb-4">
              <p className="text-xs font-bold uppercase mb-2 text-slate-500">Customer Details</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p><b>Name:</b> {selectedOrder.customer?.name}</p>
                <p><b>Phone:</b> {selectedOrder.customer?.phone}</p>
                <p><b>Address:</b> {selectedOrder.customer?.address}</p>
                <p><b>City:</b> {selectedOrder.customer?.city}</p>
                <p><b>Pincode:</b> {selectedOrder.customer?.pincode}</p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <p className="text-xs font-bold uppercase text-slate-500">Items</p>
                <p className="text-xs">{selectedOrder.products?.length} Items</p>
              </div>

              <div className="space-y-2">
                {selectedOrder.products?.map((p, i) => (
                  <div key={i} className="flex justify-between border-b pb-1 text-sm border-gray-200">
                    <p>{p.name} <span className="text-slate-400">x{p.qty}</span></p>
                    <p className="font-bold">₹{p.price}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
