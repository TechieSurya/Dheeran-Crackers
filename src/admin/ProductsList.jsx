// src/admin/ProductsList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Pencil, Search } from "lucide-react";
import { doc, deleteDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseConfig"; 
import { useProducts } from "./ProductContext";

const ProductsList = () => {
  const navigate = useNavigate();
  const { products, loading } = useProducts();

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      const list = snap.docs.map((d) => d.data().name);
      setCategories(list);
    });
    return () => unsub();
  }, []);

  const handleEdit = (product) => {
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

  if (loading) 
    return <div className="p-8 text-center text-xl font-semibold">Loading Products...</div>;

  const filteredProducts = products.filter((p) => {
    const byCategory = selectedCategory ? p.category === selectedCategory : true;
    const bySearch = searchText
      ? p.name.toLowerCase().includes(searchText.toLowerCase()) ||
        p.productCode.toLowerCase().includes(searchText.toLowerCase())
      : true;
    return byCategory && bySearch;
  });

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-blue-950">
          Product Catalog{" "}
          <span className="text-lg font-normal text-slate-500">
            ({filteredProducts.length} Items)
          </span>
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin-dashboard")}
            className="bg-blue-900 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-bold shadow"
          >
            + Add Product
          </button>

          <div className="relative">
            <input
              type="text"
              placeholder="Search product..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="border border-slate-300 p-2 rounded-lg pl-10 text-blue-900"
            />
            <Search size={18} className="absolute top-3 left-3 text-slate-400" />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-slate-300 p-2 rounded-lg text-blue-900 font-semibold"
          >
            <option value="">All Categories</option>
            {categories.map((c, idx) => (
              <option key={idx} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="bg-white border border-slate-200 p-4 rounded-xl hover:shadow-lg transition-all group"
          >
            <div className="relative overflow-hidden rounded-lg mb-4">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>

            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="text-xl font-bold text-blue-900">{product.name}</h2>
                <p className="text-xs font-bold text-slate-400 uppercase">
                  {product.category} • #{product.productCode}
                </p>
              </div>
            </div>

            <div className="mt-4 border-t pt-3">
              <p className="text-lg font-bold text-red-600">
                ₹{product.price}{" "}
                <span className="text-sm text-slate-400 line-through ml-2">
                  ₹{product.mrp}
                </span>
              </p>
            </div>

            <div className="flex justify-between items-center mt-4">
              <button 
                onClick={() => handleEdit(product)} 
                className="flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                <Pencil size={16} /> Edit
              </button>
              <button 
                onClick={() => handleDelete(product.id)} 
                className="flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-800"
              >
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
