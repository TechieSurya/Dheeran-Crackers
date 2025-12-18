// src/admin/OrderManagement.jsx
import React, { useEffect, useState } from "react";
// ⚠️ உங்கள் file path-க்கு ஏற்ப db-ஐ import செய்யவும்
import { db } from "../firebaseConfig";
// 🆕 தேவைப்படும் Firestore functions-ஐ import செய்யவும்
import { collection, getDocs, orderBy, query, where, Timestamp } from "firebase/firestore";
import { format } from "date-fns";

const OrderManagement = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    // 🆕 Date filtering state
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const loadOrders = async (start = null, end = null) => {
        setLoading(true);
        let q = collection(db, "orders");
        let queryConstraints = [];

        // 1. Date Filtering Logic
        if (start) {
            // Start Date: YYYY-MM-DD 00:00:00
            const startOfDay = new Date(start);
            startOfDay.setHours(0, 0, 0, 0);
            queryConstraints.push(where("orderDate", ">=", Timestamp.fromDate(startOfDay)));
        }

        if (end) {
            // End Date: YYYY-MM-DD 23:59:59.999
            const endOfDay = new Date(end);
            endOfDay.setHours(23, 59, 59, 999);
            queryConstraints.push(where("orderDate", "<=", Timestamp.fromDate(endOfDay)));
        }

        // 2. Sorting (orderDate-ஐப் பயன்படுத்தி sort செய்கிறது)
        queryConstraints.push(orderBy("orderDate", "desc"));

        // 3. Build the final query
        // ⚠️ குறிப்பு: ஒரே field-ல் where மற்றும் orderBy பயன்படுத்தினால், Firestore Indexing தேவைப்படும்.
        q = query(q, ...queryConstraints);

        try {
            const snap = await getDocs(q);
            setOrders(
                snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
            );
        } catch (error) {
            console.error("Error fetching orders:", error);
            alert("Error fetching orders. Check console for required Firestore Composite Indexes.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Start Date மற்றும் End Date மாறும்போதெல்லாம் ஆர்டர்களை மீண்டும் load செய்கிறது
        loadOrders(startDate, endDate);
    }, [startDate, endDate]);

    const handleReset = () => {
        setStartDate("");
        setEndDate("");
    };

    return (
        <div className="p-6 bg-slate-50 min-h-screen font-family">
            <h1 className="text-3xl font-bold mb-6 text-blue-950">📦 Order Management</h1>

            {/* Date Filter Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-6 flex flex-wrap items-end gap-4 border border-slate-100">
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Start Date</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 text-slate-700"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">End Date</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 text-slate-700"
                    />
                </div>
                <button
                    onClick={handleReset}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold px-4 py-2.5 rounded-lg transition-colors text-sm"
                >
                    Reset Filter
                </button>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.length === 0 ? (
                        <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center">
                            <p className="text-slate-400 font-medium">No orders found for the selected dates.</p>
                        </div>
                    ) : (
                        orders.map((order) => (
                            <div key={order.id} className="border border-slate-100 p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-wrap justify-between items-start mb-4 border-b border-slate-50 pb-4">
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Order ID</p>
                                        <p className="font-mono text-blue-900 font-bold bg-blue-50 px-2 py-1 rounded w-fit">{order.id}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Total Amount</p>
                                        <p className="text-xl font-bold text-red-600">₹{order.total?.toFixed(2) || '0.00'}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Ordered On</p>
                                        <p className="text-sm font-bold text-slate-700">
                                            {order.orderDate?.toDate() instanceof Date && !isNaN(order.orderDate?.toDate())
                                                ? format(order.orderDate.toDate(), 'PPP p')
                                                : 'N/A'}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                    <div className="bg-slate-50 p-4 rounded-lg">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Customer Details</h4>
                                        <div className="space-y-2 text-sm">
                                            <p className="flex justify-between"><span className="text-slate-500">Name:</span> <span className="font-bold text-slate-700">{order.customer?.name}</span></p>
                                            <p className="flex justify-between"><span className="text-slate-500">Phone:</span> <span className="font-bold text-slate-700">{order.customer?.phone}</span></p>
                                            <p className="flex justify-between"><span className="text-slate-500">City:</span> <span className="font-bold text-slate-700">{order.customer?.city}</span></p>
                                            <p className="flex justify-between"><span className="text-slate-500">Pincode:</span> <span className="font-bold text-slate-700">{order.customer?.pincode}</span></p>
                                        </div>
                                    </div>

                                    <div className="bg-slate-50 p-4 rounded-lg">
                                        <h4 className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                                            <span>Items</span>
                                            <span>{order.products?.length || 0}</span>
                                        </h4>
                                        <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                                            {order.products?.map((p, i) => (
                                                <div key={i} className="flex justify-between text-sm border-b border-slate-100 last:border-0 pb-1 last:pb-0">
                                                    <span className="text-slate-700 font-medium">{p.name} <span className="text-slate-400 text-xs">x{p.qty}</span></span>
                                                    <span className="font-bold text-slate-700">₹{p.price}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                                    <span className={`inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-full border uppercase tracking-wide
                                                ${order.orderStatus === 'NEW_WHATSAPP'
                                            ? 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                            : 'bg-green-50 text-green-700 border-green-100'}`}
                                    >
                                        <span className={`w-2 h-2 rounded-full ${order.orderStatus === 'NEW_WHATSAPP' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                                        {order.orderStatus}
                                    </span>

                                    <button className="text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline">
                                        View Full Details
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default OrderManagement;