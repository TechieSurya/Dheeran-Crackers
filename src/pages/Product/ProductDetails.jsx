import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { useCart } from "../../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      const snap = await getDoc(doc(db, "products", id));
      if (snap.exists()) {
        const data = { id: snap.id, ...snap.data() };
        setProduct(data);
        setActiveImg(data.image);
        fetchRelated(data.category, data.id);
      }
    };
    fetchProduct();
  }, [id]);

  const fetchRelated = async (category, currentId) => {
    const q = query(
      collection(db, "products"),
      where("category", "==", category)
    );
    const snap = await getDocs(q);
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((p) => p.id !== currentId);

    setRelated(items.slice(0, 6));
  };

  const inc = () => setQty((q) => q + 1);
  const dec = () => setQty((q) => (q > 1 ? q - 1 : 1));

  const add = () => addToCart({ ...product, qty });

  if (!product) return <p className="p-10 text-blue-900">Loading...</p>;

  return (
    <div className="min-h-screen bg-white font-family">
      <div className="max-w-7xl mx-auto p-6 ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* LEFT IMAGE COLUMN */}
          <div>
            {/* Main Image */}
            <img
              src={activeImg}
              className="w-full h-96 object-cover rounded-xl border shadow"
              alt=""
            />

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4 overflow-x-auto">
              {[product.image, ...(product.images || [])].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setActiveImg(img)}
                  className={`w-20 h-20 rounded-lg object-cover border cursor-pointer ${
                    activeImg === img ? "border-red-600" : "border-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT CONTENT COLUMN */}
          <div>
            <h1 className="text-4xl font-extrabold text-blue-900 mb-4">
              {product.name}
            </h1>
            {/* PRODUCT CODE ADDED HERE */}
  {product.productCode && (
    <p className="text-sm font-bold text-slate-500 mb-4 tracking-wide uppercase">
      Item Code: <span className="text-blue-600">{product.productCode}</span>
    </p>
  )}

            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl text-red-600 font-extrabold">
                ₹{product.price}
              </span>
              {product.mrp && (
                <span className="line-through text-slate-400 text-xl">
                  ₹{product.mrp}
                </span>
              )}
            </div>

            {/* QTY */}
            <div className="flex items-center gap-4 my-6">
              <button
                onClick={dec}
                className="px-4 py-2 bg-slate-200 rounded text-xl text-gray-800"
              >
                -
              </button>
              <span className="px-6 py-2 bg-slate-100 rounded text-xl font-bold text-gray-800">
                {qty}
              </span>
              <button
                onClick={inc}
                className="px-4 py-2 bg-slate-200 rounded text-xl text-gray-800"
              >
                +
              </button>

              <button
                onClick={add}
                className="ml-4 bg-blue-900 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-lg"
              >
                Add to Cart
              </button>
            </div>

            {/* Safety */}
            {product.safety && (
  <p className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg mb-4 text-sm font-semibold">
    ⚠ Safety: {product.safety}
  </p>
)}


            {/* Highlights */}
            {product.highlights && product.highlights.length > 0 && (
  <ul className="list-disc pl-6 text-slate-700 space-y-1">
    {product.highlights.split(",").map((h, idx) => (
      <li key={idx}>{h.trim()}</li>
    ))}
  </ul>
)}

          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12 border-b flex gap-8">
          {["description", "reviews", "more"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-2 text-lg font-bold ${
                tab === t
                  ? "text-red-600 border-b-2 border-red-600"
                  : "text-blue-900"
              }`}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div className="mt-6 text-slate-700 leading-7">
         {tab === "description" && <p>{product.description || "No description available"}</p>}

          {tab === "reviews" && (
            <p className="font-bold text-blue-900">
              ⭐ {product.rating} / 5 ({product.reviewCount} reviews)
            </p>
          )}

          {tab === "more" && <p>{product.moreInfo || "More details not provided"}</p>}
        </div>

        {/* Related Section */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-blue-900 mb-6">
              Related Products
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
              {related.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border rounded-xl shadow p-3"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                  <p className="font-semibold text-sm text-blue-900 line-clamp-2">
                    {p.name}
                  </p>
                  <p className="text-red-600 font-bold text-sm">₹{p.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
