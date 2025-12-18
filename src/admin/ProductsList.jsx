// src/admin/ProductsList.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Pencil } from "lucide-react";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebaseConfig"; 
import { useProducts } from "./ProductContext";

const ProductsList = () => {
  const navigate = useNavigate();
  const { products, loading } = useProducts();

  const handleEdit = (product) => {
    // 🚩 Navigate to the Add Product page and pass the product data as 'state'
    navigate("/admin-dashboard", { 
      state: { editingProduct: product } 
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "products", id));
      alert("Product deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete product");
    }
  };

  if (loading) return <div className="p-8 text-center text-xl font-semibold">Loading Products...</div>;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-blue-950">
        Product Catalog <span className="text-lg font-normal text-slate-500">({products.length} Items)</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white border border-slate-200 p-4 rounded-xl hover:shadow-lg transition-all group">
            <div className="relative overflow-hidden rounded-lg mb-4">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>

            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="text-xl font-bold text-blue-900">{product.name}</h2>
                <p className="text-xs font-bold text-slate-400 uppercase">{product.category} • #{product.productCode}</p>
              </div>
            </div>

            <div className="mt-4 border-t pt-3">
              <p className="text-lg font-bold text-red-600">₹{product.price} <span className="text-sm text-slate-400 line-through ml-2">₹{product.mrp}</span></p>
            </div>

            <div className="flex justify-between items-center mt-4">
              <button onClick={() => handleEdit(product)} className="flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800">
                <Pencil size={16} /> Edit
              </button>
              <button onClick={() => handleDelete(product.id)} className="flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-800">
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;