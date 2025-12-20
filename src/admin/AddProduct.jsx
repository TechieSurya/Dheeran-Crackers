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
import { ImagePlus, Trash2, Video, ArrowLeft, Save, Plus } from "lucide-react";

const InputField = ({ label, name, value, onChange, type = "text", placeholder, required = false }) => (
  <div className="flex flex-col space-y-2">
    <label className="text-[13px] font-bold text-slate-500 uppercase tracking-wider ml-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="border border-slate-200 p-3.5 rounded-2xl bg-white focus:ring-4 focus:ring-red-50 focus:border-red-400 transition-all outline-none text-slate-800 shadow-sm"
    />
  </div>
);

const AddProduct = () => {
  const { addProduct } = useProducts();
  const location = useLocation();
  const navigate = useNavigate();

  const editingProduct = location.state?.editingProduct || null;

  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [previews, setPreviews] = useState([]);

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
    images: [],
    videos: [],
    highlights: "",
    safety: "",
    description: "",
    moreInfo: "",
    isFestivalSpecial: false,
    isMostLoved: false,
    outOfStock: false,
    isBigBoomSale: false,
    hideProduct: false,
  });

  useEffect(() => {
    if (editingProduct) setProduct(editingProduct);
  }, [editingProduct]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      setCategories(snap.docs.map(d => ({ id: d.id, name: d.data().name })));
    });
    return () => unsub();
  }, []);

  // Preview Logic
  useEffect(() => {
    if (images.length === 0) return;
    const objectUrls = images.map(img => URL.createObjectURL(img));
    setPreviews(objectUrls);
    return () => objectUrls.forEach(url => URL.revokeObjectURL(url));
  }, [images]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({ ...product, [name]: type === "checkbox" ? checked : value });
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;
    await addDoc(collection(db, "categories"), { name: newCategory.trim() });
    setNewCategory("");
  };

  const handleRemoveCategory = async (id) => {
    if (window.confirm("Delete this category?")) await deleteDoc(doc(db, "categories", id));
  };

  const uploadAllMedia = async () => {
    const storage = getStorage(db.app);
    const uploadFiles = async (files, folder) => {
      const uploads = files.map(async (file, i) => {
        const ext = file.name.split(".").pop();
        const fileName = `${product.productCode}-${Date.now()}-${i}.${ext}`;
        const mediaRef = ref(storage, `products/${product.productCode}/${folder}/${fileName}`);
        await uploadBytes(mediaRef, file);
        return await getDownloadURL(mediaRef);
      });
      return Promise.all(uploads);
    };

    const imageURLs = images.length ? await uploadFiles(images, "images") : product.images;
    const videoURLs = videos.length ? await uploadFiles(videos, "videos") : product.videos;

    return {
      image: imageURLs[0] || product.image,
      images: imageURLs,
      videos: videoURLs,
    };
  };

  const handleSaveProduct = async () => {
    if (!product.category || !product.productCode || !product.name || !product.price)
      return alert("Fill all required * fields!");

    setUploading(true);
    try {
      const uploaded = await uploadAllMedia();
      const finalData = { ...product, ...uploaded, updatedAt: new Date() };

      if (editingProduct) {
        await updateDoc(doc(db, "products", editingProduct.id), finalData);
      } else {
        await addProduct(finalData);
      }
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert("Error saving product!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 bg-[#f9fafb] min-h-screen text-black">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-red-600 font-semibold mb-2 transition-colors">
            <ArrowLeft size={18} className="mr-1" /> Back to Products
          </button>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            {editingProduct ? "Edit Product" : "New Product"}
          </h1>
        </div>
        <div className="flex gap-3">
          <button 
            disabled={uploading}
            onClick={handleSaveProduct}
            className="flex items-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-red-200 disabled:opacity-50"
          >
            {uploading ? "Uploading..." : <><Save size={20} className="mr-2"/> {editingProduct ? "Update" : "Publish"}</>}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Form Details */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="w-1.5 h-6 bg-red-600 rounded-full mr-3"></span> Basic Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col space-y-2">
                <label className="text-[13px] font-bold text-slate-500 uppercase tracking-wider ml-1">Category *</label>
                <select 
                  name="category" 
                  value={product.category} 
                  onChange={handleChange}
                  className="border border-slate-200 p-3.5 rounded-2xl bg-white focus:ring-4 focus:ring-red-50 outline-none"
                >
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <InputField label="Product Code" name="productCode" value={product.productCode} onChange={handleChange} required />
              <div className="md:col-span-2">
                <InputField label="Product Name" name="name" value={product.name} onChange={handleChange} required />
              </div>
              <InputField label="MRP (₹)" name="mrp" type="number" value={product.mrp} onChange={handleChange} />
              <InputField label="Selling Price (₹)" name="price" type="number" value={product.price} onChange={handleChange} required />

              <InputField label="Highlights (comma separated)" name="highlights" value={product.highlights} onChange={handleChange} />
            <InputField label="Safety Message" name="safety" value={product.safety} onChange={handleChange} />
            <InputField label="Description" name="description" value={product.description} onChange={handleChange} />
            <InputField label="More Information" name="moreInfo" value={product.moreInfo} onChange={handleChange} />
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="w-1.5 h-6 bg-blue-600 rounded-full mr-3"></span> Media Assets
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center hover:bg-slate-50 transition-colors group">
                <ImagePlus size={40} className="text-slate-300 group-hover:text-red-500 transition-colors mb-2" />
                <p className="text-sm font-bold text-slate-500">Upload Images</p>
                <input multiple type="file" accept="image/*" onChange={(e) => setImages(Array.from(e.target.files))} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
              <div className="relative border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center hover:bg-slate-50 transition-colors group">
                <Video size={40} className="text-slate-300 group-hover:text-blue-500 transition-colors mb-2" />
                <p className="text-sm font-bold text-slate-500">Upload Videos</p>
                <input multiple type="file" accept="video/*" onChange={(e) => setVideos(Array.from(e.target.files))} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            </div>

            {/* Live Previews */}
            {previews.length > 0 && (
              <div className="flex flex-wrap gap-4 mt-6">
                {previews.map((url, i) => (
                  <img key={i} src={url} alt="Preview" className="w-20 h-20 object-cover rounded-xl border-2 border-white shadow-md" />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Settings */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-6">Product Tags</h2>
            <div className="space-y-4">
              {["isFestivalSpecial", "isMostLoved", "outOfStock", "isBigBoomSale", "hideProduct"].map((key) => (
                <label key={key} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">
                  <span className="text-[14px] font-bold text-slate-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^is /, '')}
                  </span>
                  <input 
                    type="checkbox" 
                    name={key} 
                    checked={product[key]} 
                    onChange={handleChange} 
                    className="w-5 h-5 accent-red-600 rounded"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Manage Categories</h2>
            <div className="flex gap-2 mb-6">
              <input 
                value={newCategory} 
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="New name..."
                className="flex bg-slate-50 border border-slate-200 p-2.5 rounded-xl
                 outline-none focus:border-blue-400 w-3/2"
              />
              <button onClick={handleAddCategory} className="bg-slate-900 text-white p-2.5 rounded-xl hover:bg-black transition-all">
                <Plus size={20} />
              </button>
            </div>
            <div className="max-h-48 overflow-y-auto space-y-2 pr-2">
              {categories.map((c) => (
                <div key={c.id} className="flex justify-between items-center bg-slate-50 px-4 py-2.5 rounded-xl group border border-slate-100">
                  <span className="text-sm font-medium text-slate-900">{c.name}</span>
                  <button
  onClick={() => handleRemoveCategory(c.id)}
  className="text-slate-400 hover:text-red-500 transition-colors"
>
  <Trash2 size={16} />
</button>
                </div>
              ))}
            </div>
          </section>
        </div>

      </div>
    </div>
  );
};

export default AddProduct;