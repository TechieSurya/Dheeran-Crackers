import ProductSection from "./ProductSection";


const Products = () => {

  const categoryData = [
    {
      title: "1000 Wala",
      items: [
        { name: "1000 Wala Bomb", image: "/img/card1.png", rating: 4, reviews: 120, originalPrice: 999, salePrice: 799, stock: 10 },
        { name: "Double Sound Crackers", image: "/img/card2.png", rating: 5, reviews: 200, originalPrice: 1099, salePrice: 899, stock: 5 },
        { name: "Mega Sound Pack", image: "/img/card3.png", rating: 4, reviews: 80, originalPrice: 1299, salePrice: 999, stock: 8 },
        { name: "Classic Wala", image: "/img/card4.png", rating: 3, reviews: 50, originalPrice: 899, salePrice: 699, stock: 6 },
        { name: "Kids Wala", image: "/img/card5.png", rating: 5, reviews: 310, originalPrice: 599, salePrice: 449, stock: 12 },
        { name: "Premium 1000 Wala", image: "/img/card6.png", rating: 5, reviews: 400, originalPrice: 1499, salePrice: 1199, stock: 3 },
      ]
    },
    {
      title: "Night Crackers",
      items: [
        { name: "Sky Rocket", image: "/img/card7.png", rating: 5, reviews: 450, originalPrice: 1599, salePrice: 1299, stock: 4 },
        { name: "Diwali Spark Pack", image: "/img/card8.png", rating: 4, reviews: 210, originalPrice: 899, salePrice: 699, stock: 6 },
        { name: "Blue Flame Rockets", image: "/img/card9.png", rating: 5, reviews: 300, originalPrice: 1999, salePrice: 1599, stock: 2 },
        { name: "Fancy Turbo Rocket", image: "/img/card10.png", rating: 4, reviews: 190, originalPrice: 1299, salePrice: 999, stock: 10 },
        { name: "Color Bomb", image: "/img/card11.png", rating: 5, reviews: 510, originalPrice: 899, salePrice: 649, stock: 8 },
        { name: "Mega Festival Rocket", image: "/img/card12.png", rating: 5, reviews: 690, originalPrice: 2499, salePrice: 1899, stock: 3 },
      ]
    }
  ];

  return (
    <div className="p-6">
      {categoryData.map((cat, i) => (
        <ProductSection key={i} title={cat.title} products={cat.items} />
        
      ))}
    </div>
  );
};

export default Products;
