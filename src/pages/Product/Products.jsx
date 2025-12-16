import { useProducts } from "../../admin/ProductContext";
import ProductSection from "./ProductSection";

const Products = () => {
  const { products, loading } = useProducts();

  if (loading) {
    return <div className="p-10 text-center">Loading products...</div>;
  }

  // 🔹 Group products by category
  const groupedByCategory = products.reduce((acc, product) => {
    if (product.hideProduct) return acc; // hidden products skip

    const category = product.category || "Others";
    if (!acc[category]) acc[category] = [];
    acc[category].push(product);
    return acc;
  }, {});

  return (
    <div className="p-6">
      {Object.entries(groupedByCategory).map(([categoryName, items]) => (
        <ProductSection
          key={categoryName}
          title={categoryName}
          products={items}
        />
      ))}
    </div>
  );
};

export default Products;
