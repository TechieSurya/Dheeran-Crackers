// src/admin/Products.jsx (Updated to handle loading)

import React from "react";
// ProductContext-oda path-ai unga file structure-ku etthamaari maathunga
import { useProducts } from "./ProductContext"; 

const ProductsList = () => {
    // 🆕 New: Get loading state from context
    const { products, loading } = useProducts(); 

    if (loading) {
        return (
            <div className="p-8 bg-gray-100 min-h-screen flex justify-center items-center">
                <div className="text-xl font-semibold text-gray-600">Loading Products...</div>
            </div>
        );
    }

    return (
        <div className="p-8 bg-white min-h-screen font-family">
            <h1 className="text-3xl font-bold mb-6">
                Product Catalog ({products.length} Items)
            </h1>
            {/* Products grid remains the same, displaying data from Firebase */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="border p-4 rounded-lg shadow hover:shadow-lg transition-shadow"
                    >
                        {/* Image source now comes from Firebase Storage URL */}
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-40 object-cover rounded mb-3"
                        />
                        <h2 className="text-xl font-semibold mb-1">{product.name}</h2>
                        <p className="text-sm text-gray-500">
                            Category: {product.category}
                        </p>
                        <p className="text-sm text-gray-500">Code: {product.productCode}</p>
                        <p className="text-lg font-bold text-red-600 mt-2">
                            Selling Price: ₹{product.price.toFixed(2)}
                        </p>
                        <p className="text-sm line-through text-gray-400">
                            MRP: ₹{product.mrp.toFixed(2)}
                        </p>
                        {product.isMostLoved && (
                            <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                ⭐ Most Loved
                            </span>
                        )}
                        {product.outOfStock && (
                            <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded ml-2">
                                Out of Stock
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsList;