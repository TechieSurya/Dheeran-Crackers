import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useProducts } from "../admin/ProductContext";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db } from "../firebaseConfig";
import {
  doc,
  updateDoc,
  collection,
  addDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
}) => (
  <div className="flex flex-col">
    <label htmlFor={name} className="mb-1 text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="border border-slate-300 p-2 rounded-md focus:border-blue-400 
      focus:ring-1 focus:ring-blue-400 text-gray-700"
    />
  </div>
);

const AddProduct = () => {
  const { addProduct } = useProducts();
  const location = useLocation();
  const navigate = useNavigate();

  const editingProduct = location.state?.editingProduct || null;

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // 🔥 CATEGORIES FROM FIRESTORE
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  const [product, setProduct] = useState({
    category: "",
    productCode: "",
    name: "",
    per: "",
    mrp: "",
    price: "",
    sortOrder: "",
    image: "",
    mediaType: "image",
    isFestivalSpecial: false,
    isMostLoved: false,
    outOfStock: false,
    isBigBoomSale: false,
    hideProduct: false,
  });

  const [fileType, setFileType] = useState("image");

  // 🔥 PREFILL EDIT DATA
  useEffect(() => {
    if (editingProduct) {
      setProduct(editingProduct);
      setFileType(editingProduct.mediaType || "image");
    }
  }, [editingProduct]);

  // 🔥 GET CATEGORIES FROM FIRESTORE
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        name: d.data().name,
      }));
      setCategories(list);
    });
    return () => unsub();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({ ...product, [name]: type === "checkbox" ? checked : value });
  };

  // ➕ ADD NEW CATEGORY
  const handleAddCategory = async () => {
    if (!newCategory.trim()) return alert("Enter category name");

    await addDoc(collection(db, "categories"), {
      name: newCategory.trim(),
    });

    setNewCategory("");
  };

  // ❌ REMOVE CATEGORY
  const handleRemoveCategory = async (id) => {
    const ok = window.confirm("Delete this category?");
    if (!ok) return;
    await deleteDoc(doc(db, "categories", id));
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) setFile(e.target.files[0]);
  };

  const uploadFile = async () => {
    if (!file) return product.image;

    setUploading(true);

    try {
      const ext = file.name.split(".").pop();
      const fileName = `${product.productCode}-${Date.now()}.${ext}`;
      const storageRef = ref(
        getStorage(db.app),
        `products/${product.productCode}/${fileName}`
      );

      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setUploading(false);
      return url;
    } catch (err) {
      console.error(err);
      alert("Upload failed");
      setUploading(false);
      return null;
    }
  };

  const handleSaveProduct = async () => {
    if (!product.category || !product.productCode || !product.name || !product.price) {
      return alert("Fill all required * fields!");
    }

    if (!editingProduct && !file) {
      return alert(`Upload product ${fileType}`);
    }

    if (!window.confirm(editingProduct ? "Update product?" : "Save product?")) return;

    setUploading(true);
    const imageUrl = await uploadFile();
    if (!imageUrl) return setUploading(false);

    const finalData = {
      ...product,
      image: imageUrl,
      updatedAt: new Date(),
    };

    try {
      if (editingProduct) {
        await updateDoc(doc(db, "products", editingProduct.id), finalData);
        alert("Updated!");
        navigate("/admin/products");
      } else {
        const res = await addProduct({
          ...finalData,
          rating: 4,
          reviews: Math.floor(Math.random() * 200) + 100,
        });
        res.success ? alert(res.message) : alert(res.message);
        navigate("/admin/products");
      }
    } catch (err) {
      console.log(err);
      alert("Error occurred");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen font-family">
      <h1 className="text-3xl font-extrabold text-blue-950 mb-6">
        {editingProduct ? "✨ Edit Product" : "✨ Add New Product"}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-6 text-blue-900 border-b pb-2">
            Product Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* CATEGORY DROPDOWN */}
            <div className="flex flex-col">
              <label className="text-sm font-bold text-slate-700">
                Select Category <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={product.category}
                onChange={handleChange}
                className="border p-2 rounded-lg text-gray-500"
              >
                <option value="">--- Select Category ---</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <InputField label="Product Code" name="productCode" value={product.productCode} onChange={handleChange} required />
            <InputField label="Product Name" name="name" value={product.name} onChange={handleChange} required />
            <InputField label="Sort Order" name="sortOrder" value={product.sortOrder} onChange={handleChange} />

            <InputField label="Unit (Per)" name="per" value={product.per} onChange={handleChange} />
            <InputField label="MRP (₹)" name="mrp" value={product.mrp} onChange={handleChange} />
            <InputField label="Selling Price (₹)" name="price" value={product.price} onChange={handleChange} required />
          </div>

          {/* Upload Area */}
          <h2 className="text-xl font-bold mt-8 mb-4 text-blue-900 border-b pb-2">
            Image / Video Upload
          </h2>

          <div className="flex gap-4 items-center mb-4">
            <label className="font-bold text-sm text-slate-700">Media Type:</label>
            <select
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              className="border p-2 rounded-lg text-slate-700"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>

          <input type="file" accept={fileType === "image" ? "image/*" : "video/*"} 
          onChange={handleFileChange} className="bg-gray-100 text-black py-4 px-3 rounded-2xl shadow"/>

          {file && (
            <p className="text-sm text-green-600">Selected: {file.name}</p>
          )}
        </div>

        {/* CATEGORY MANAGE PANEL */}
        <div className="bg-white p-8 rounded-xl border space-y-8 h-fit">
          <div>
            <h2 className="font-bold text-xl border-b pb-2 mb-4 text-blue-900 ">Manage Categories</h2>
            <InputField label="New Category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
            <button onClick={handleAddCategory} className="bg-blue-900 text-white px-4 py-2 w-full mt-3 rounded-lg">
              Add Category
            </button>

            <ul className="mt-4 space-y-2">
              {categories.map((c) => (
                <li key={c.id} className="flex justify-between bg-slate-100 p-2 rounded-lg text-black">
                  <span>{c.name}</span>
                  <button className="text-red-500 text-xs" onClick={() => handleRemoveCategory(c.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-xl border-b pb-2 mb-4 text-blue-900 ">
              Product Settings
            </h2>

            <div className="flex flex-col gap-2 text-sm bg-blue-50 p-4 rounded-lg border
            text-black">
              <label><input type="checkbox" name="isFestivalSpecial" checked={product.isFestivalSpecial} onChange={handleChange}/> Festival Special</label>
              <label><input type="checkbox" name="isMostLoved" checked={product.isMostLoved} onChange={handleChange}/> Most Loved</label>
              <label><input type="checkbox" name="outOfStock" checked={product.outOfStock} onChange={handleChange}/> Out Of Stock</label>
              <label><input type="checkbox" name="isBigBoomSale" checked={product.isBigBoomSale} onChange={handleChange}/> Big Boom Sale</label>
              <label><input type="checkbox" name="hideProduct" checked={product.hideProduct} onChange={handleChange}/> Hide Product</label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8">
        <button disabled={uploading} onClick={handleSaveProduct} className="bg-red-600 text-white px-8 py-3 rounded-xl">
          {uploading ? "Uploading..." : editingProduct ? "Update Product" : "Save Product"}
        </button>
        <button onClick={() => navigate(-1)} className="border px-6 py-3 rounded-xl">
          Back
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
