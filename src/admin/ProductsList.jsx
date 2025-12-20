import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Pencil, Search, Plus, Filter, Tag } from "lucide-react";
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
      // You can add a toast notification here
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete product");
    }
  };

  const filteredProducts = products.filter((p) => {
    const byCategory = selectedCategory ? p.category === selectedCategory : true;
    const bySearch = searchText
      ? p.name.toLowerCase().includes(searchText.toLowerCase()) ||
        p.productCode.toLowerCase().includes(searchText.toLowerCase())
      : true;
    return byCategory && bySearch;
  });

  if (loading) {
    return (
      <div className="p-10 flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 bg-[#f8fafc] min-h-screen font-sans">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              Product Catalog
            </h1>
            <p className="text-slate-500 font-medium mt-1">
              Showing {filteredProducts.length} high-quality crackers in your inventory.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-2xl font-bold shadow-lg shadow-red-200 transition-all active:scale-95"
          >
            <Plus size={20} /> Add New Product
          </button>
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or code..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 p-3.5 pl-12 rounded-xl focus:ring-4 focus:ring-red-50 focus:bg-white focus:border-red-200 outline-none transition-all text-slate-800"
            />
          </div>

          <div className="flex gap-3">
            <div className="relative min-w-[180px]">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 p-3.5 pl-11 rounded-xl focus:ring-4 focus:ring-red-50 outline-none appearance-none font-semibold text-slate-600"
              >
                <option value="">All Categories</option>
                {categories.map((c, idx) => (
                  <option key={idx} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="group bg-white rounded-[2.5rem] p-4 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 relative"
          >
            {/* Status Badges */}
            <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
              {product.outOfStock && (
                <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                  Out of Stock
                </span>
              )}
              {product.isFestivalSpecial && (
                <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                  Special
                </span>
              )}
            </div>

            {/* Image Wrapper */}
            <div className="relative h-56 w-full overflow-hidden rounded-[2rem] mb-5">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Content */}
            <div className="px-2">
              <div className="flex items-center gap-2 mb-1">
                <Tag size={12} className="text-red-500" />
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{product.category}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-800 leading-tight mb-1 group-hover:text-red-600 transition-colors">
                {product.name}
              </h2>
              <p className="text-xs font-bold text-slate-400 mb-4 tracking-tighter">CODE: {product.productCode}</p>

              <div className="flex items-end justify-between border-t border-slate-50 pt-4 mt-auto">
                <div>
                  <p className="text-xs font-bold text-slate-400 line-through">₹{product.mrp}</p>
                  <p className="text-2xl font-black text-slate-900">₹{product.price}</p>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEdit(product)} 
                    className="p-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-sm shadow-blue-100"
                    title="Edit Product"
                  >
                    <Pencil size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)} 
                    className="p-3 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-sm shadow-red-100"
                    title="Delete Product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200 mt-10">
          <p className="text-slate-400 font-bold text-lg">No products found matching your search.</p>
          <button onClick={() => {setSearchText(""); setSelectedCategory("");}} className="text-red-600 font-black mt-2 underline">Clear Filters</button>
        </div>
      )}
    </div>
  );
};

export default ProductsList;