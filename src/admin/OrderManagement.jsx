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
        <div className="p-6 bg-gray-50 min-h-screen font-family">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">📦 Order Management</h1>

            {/* Date Filter Section */}
            <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap items-end gap-4 border">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="p-2 border rounded"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="p-2 border rounded"
                    />
                </div>
                <button
                    onClick={handleReset}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    Reset Filter
                </button>
            </div>

            {loading ? (
                <p className="text-lg text-blue-600">Loading orders...</p>
            ) : (
                <div className="space-y-4">
                    {orders.length === 0 ? (
                        <p className="text-gray-500">No orders found for the selected dates.</p>
                    ) : (
                        orders.map((order) => (
                            <div key={order.id} className="border p-4 rounded-lg bg-white shadow-md">
                                <p className="text-sm text-gray-500">
                                    Order ID: <span className="font-mono">{order.id}</span>
                                </p>
                                <p className="text-lg font-bold mt-1">
                                    Total: <span className="text-red-600">₹{order.total?.toFixed(2) || '0.00'}</span>
                                </p>
                                <p className="text-sm text-gray-500">
                                    Ordered on: 
                                    {/* Firestore Timestamp-ஐ date-ஆக மாற்றி format செய்கிறது */}
                                    {order.orderDate?.toDate() instanceof Date && !isNaN(order.orderDate?.toDate())
                                        ? format(order.orderDate.toDate(), 'PPP p')
                                        : 'N/A'}
                                </p>
                                
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3 text-sm">
                                    <p><b>Name:</b> {order.customer?.name}</p>
                                    <p><b>Phone:</b> {order.customer?.phone}</p>
                                    <p><b>Pincode:</b> {order.customer?.pincode}</p>
                                    <p><b>City:</b> {order.customer?.city}</p>
                                </div>

                                <p className="mt-2 font-semibold">Products ({order.products?.length || 0}):</p>
                                <div className="bg-gray-100 p-2 rounded max-h-24 overflow-y-auto">
                                    {order.products?.map((p, i) => (
                                        <p key={i} className="text-xs">
                                            • {p.name} × {p.qty} (₹{p.price})
                                        </p>
                                    ))}
                                </div>

                                <p className="mt-3">
                                    <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full 
                                                ${order.orderStatus === 'NEW_WHATSAPP' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}
                                    >
                                        Status: {order.orderStatus}
                                    </span>
                                </p>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default OrderManagement;