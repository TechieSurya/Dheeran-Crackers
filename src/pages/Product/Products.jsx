import { useState } from "react";
import { useProducts } from "../../admin/ProductContext";
import ProductSection from "./ProductSection";
import QuickViewModal from "../../components/QuickViewModal";

const Products = () => {
  const { products, loading } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 font-medium">Loading premium crackers...</p>
        </div>
      </div>
    );
  }

  // 🔹 Group products by category
  const groupedByCategory = products.reduce((acc, product) => {
    if (product.hideProduct) return acc; // hidden products skip

    // Normalize category to title case for cleaner grouping
    const category = product.category || "Others";
    if (!acc[category]) acc[category] = [];
    acc[category].push(product);
    return acc;
  }, {});

  // Define custom order for categories if needed, or sort alphabetically
  const sortedCategories = Object.keys(groupedByCategory).sort();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header Banner - Light Theme */}
      <div className="bg-white py-12 px-6 mb-10 border-b border-slate-100">
        <div className="container mx-auto text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-950">Our Premium <span className="text-red-600">Collection</span></h1>
          <p className="text-slate-600 max-w-2xl text-lg">
            Explore our wide range of high-quality crackers for every occasion.
            From dazzling sparklers to thundering sky shots, we have it all.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {sortedCategories.map((categoryName) => (
          <ProductSection
            key={categoryName}
            title={categoryName}
            products={groupedByCategory[categoryName]}
            onQuickView={(product) => setSelectedProduct(product)}
          />
        ))}

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-slate-700 mb-2">No Products Found</h3>
            <p className="text-slate-500">We are restocking soon. Please check back later.</p>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default Products;
