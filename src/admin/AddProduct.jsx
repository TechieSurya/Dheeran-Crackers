// src/admin/AddProduct.jsx (Updated for Firebase Storage and Firestore)

import { useState } from "react";
import { useProducts } from "../admin/ProductContext"; 
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage"; // Import Storage functions
import { db } from "../firebaseConfig"; // Assuming db is exported from firebase.js

// ... InputField component (no change) ...
const InputField = ({ label, name, value, onChange, type = "text", placeholder, required = false }) => (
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
            className="border p-2 rounded-md focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
        />
    </div>
);
// ...

const AddProduct = () => {
    const { addProduct } = useProducts(); 
    const [file, setFile] = useState(null); // State for the actual file object
    const [uploading, setUploading] = useState(false); // Loading state for upload

    // ... (Category State and Product State - no change, except the image/media handling) ...
    const [categories, setCategories] = useState([
        "1000 Wala", "Night Crackers", "Sparklers"
    ]);
    const [newCategory, setNewCategory] = useState("");
    const [product, setProduct] = useState({
        // ... (all other product fields) ...
        category: "", productCode: "", name: "", per: "", mrp: "", price: "", sortOrder: "",
        image: "", // This will store the Firebase Storage URL
        mediaType: "image", isFestivalSpecial: false, isMostLoved: false, outOfStock: false, isBigBoomSale: false, hideProduct: false,
    });
    const [fileType, setFileType] = useState("image");


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setProduct({ ...product, [name]: type === 'checkbox' ? checked : value, });
    };

    const handleAddCategory = () => {
        if (!newCategory.trim()) return;
        setCategories([...categories, newCategory.trim()]);
        setNewCategory("");
    };

    // 🆕 New: Handle File Selection
    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    // 🆕 New: Upload File to Firebase Storage
    const uploadFile = async () => {
        if (!file) return null;
        setUploading(true);
        
        try {
            // Create a storage reference: `products/{productCode}/{fileName}`
            const fileExtension = file.name.split('.').pop();
            const fileName = `${product.productCode || 'temp'}-${Date.now()}.${fileExtension}`;
            const storageRef = ref(getStorage(db.app), `products/${product.productCode}/${fileName}`);
            
            await uploadBytes(storageRef, file);
            const url = await getDownloadURL(storageRef);
            
            setUploading(false);
            return url;
            
        } catch (error) {
            console.error("File upload failed:", error);
            setUploading(false);
            alert("File upload failed. Check console for details.");
            return null;
        }
    };

    // ✅ Updated: Save Product Logic
    const handleSaveProduct = async () => {
        if (!product.category || !product.productCode || !product.name || !product.price) {
            alert("Please fill in all required fields (*).");
            return;
        }
        if (!file) {
             alert(`Please select a ${fileType} to upload.`);
             return;
        }

        const confirmSave = window.confirm("Are you sure you want to save this product?");
        if (!confirmSave) return;
        
        // 1. Upload the file first
        const imageUrl = await uploadFile();
        if (!imageUrl) return; // Stop if upload failed

        // 2. Prepare final data for Firestore
        const finalProductData = {
  ...product,
  image: imageUrl,
  rating: 4,              // default rating
  reviews: Math.floor(Math.random() * 200) + 100, // 100–300 reviews
};


        // 3. Save product data to Firestore via Context
        const result = await addProduct(finalProductData);

        if (result.success) {
            alert(result.message);
            // Reset form fields
            setProduct({ category: "", productCode: "", name: "", per: "", mrp: "", price: "", sortOrder: "", image: "", mediaType: "image", isFestivalSpecial: false, isMostLoved: false, outOfStock: false, isBigBoomSale: false, hideProduct: false, });
            setFile(null); // Clear file state
        } else {
            alert(`Error: ${result.message}`);
        }
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen font-family">
            <h1 className="text-3xl font-extrabold text-gray-800 mb-6">✨ Add New Product</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* ================= LEFT (Product Info & Media) ================= */}
                <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                    <h2 className="text-xl font-semibold mb-6 text-gray-700">Product Information</h2>
                    {/* ... (All InputField components unchanged, using handleChange) ... */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Category Select */}
                        <div className="flex flex-col">
                            <label htmlFor="category" className="mb-1 text-sm font-medium text-gray-700">Select Category <span className="text-red-500">*</span></label>
                            <select
                                id="category" name="category" value={product.category} onChange={handleChange} required
                                className="border p-2 rounded-md bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                            >
                                <option value="">--- Select Category ---</option>
                                {categories.map((cat, i) => (<option key={i} value={cat}>{cat}</option>))}
                            </select>
                        </div>
                        <InputField label="Product Code" name="productCode" value={product.productCode} onChange={handleChange} placeholder="e.g., C001" required/>
                        <InputField label="Product Name" name="name" value={product.name} onChange={handleChange} placeholder="e.g., High-Power Rocket" required/>
                        <InputField label="Sort Order" name="sortOrder" value={product.sortOrder} onChange={handleChange} type="number" placeholder="e.g., 10"/>
                        <InputField label="Unit (Per)" name="per" value={product.per} onChange={handleChange} placeholder="e.g., Box / 10 Pcs"/>
                        <InputField label="MRP (₹)" name="mrp" value={product.mrp} onChange={handleChange} type="number" placeholder="e.g., 500"/>
                        <InputField label="Selling Price (₹)" name="price" value={product.price} onChange={handleChange} type="number" placeholder="e.g., 450" required/>
                    </div>

                    {/* Image & Video Upload Section (UPDATED) */}
                    <h2 className="text-xl font-semibold mt-8 mb-4 text-gray-700">Image / Video Upload</h2>
                    
                    {/* Media Type Dropdown */}
                    <div className="flex gap-4 items-center mb-4">
                        <label className="text-sm font-medium text-gray-700">Media Type:</label>
                        <select
                            value={fileType}
                            onChange={(e) => { setFileType(e.target.value); setFile(null); }} // Reset file when changing type
                            className="border p-2 rounded-md bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                        >
                            <option value="image">Image</option>
                            <option value="video">Video</option>
                        </select>
                    </div>

                    {/* File Input */}
                    <div className="flex flex-col">
                        <label htmlFor="file-upload" className="mb-1 text-sm font-medium text-gray-700">
                            {fileType === 'image' ? 'Upload Product Image' : 'Upload Product Video'}
                        </label>
                        <input
                            type="file"
                            id="file-upload"
                            accept={fileType === 'image' ? "image/*" : "video/*"}
                            onChange={handleFileChange} // Use the new file change handler
                            className="border p-2 w-full rounded-md bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                         {file && (
                             <p className="mt-2 text-sm text-green-600 font-medium">Selected: {file.name}</p>
                         )}
                         <p className="mt-2 text-xs text-gray-500">
                             {fileType === 'image' ? 'Recommended: square image.' : 'Max file size 10MB.'}
                         </p>
                    </div>
                </div>

                {/* ================= RIGHT (Categories & Settings) ================= */}
                {/* ... (Right column components unchanged) ... */}
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-8">
                    
                    {/* Category Management */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">Manage Categories</h2>

                        <InputField label="New Category Name" name="newCategory" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="e.g., Rocket Items"/>

                        <button onClick={handleAddCategory} className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 mt-3 w-full rounded-md transition-colors font-semibold">
                            Add Category
                        </button>

                        <div className="mt-6 border-t pt-4">
                            <h3 className="text-md font-semibold mb-2">Available Categories</h3>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat, i) => (<span key={i} className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full">{cat}</span>))}
                            </div>
                        </div>
                    </div>
                    
                    <hr className="border-gray-200" />
                    
                    {/* Product Settings */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">Product Settings</h2>
                        <div className="grid grid-cols-1 gap-3 text-sm bg-blue-50 p-4 rounded-lg">
                            <label className="flex items-center gap-2"><input type="checkbox" name="isFestivalSpecial" checked={product.isFestivalSpecial} onChange={handleChange} /> Is Festival Special</label>
                            <label className="flex items-center gap-2"><input type="checkbox" name="isMostLoved" checked={product.isMostLoved} onChange={handleChange} /> Is Most Loved</label>
                            <label className="flex items-center gap-2 text-red-600"><input type="checkbox" name="outOfStock" checked={product.outOfStock} onChange={handleChange} /> Out of Stock</label>
                            <label className="flex items-center gap-2"><input type="checkbox" name="isBigBoomSale" checked={product.isBigBoomSale} onChange={handleChange} /> Is Big Boom Sale</label>
                            <label className="flex items-center gap-2 text-red-600"><input type="checkbox" name="hideProduct" checked={product.hideProduct} onChange={handleChange} /> Hide this Product</label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Final Action Buttons (UPDATED LOADING STATE) */}
            <div className="flex justify-end gap-4 mt-8">
                <button 
                    onClick={handleSaveProduct}
                    disabled={uploading} // Disable button while uploading
                    className={`text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-lg ${uploading ? 'bg-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                >
                    {uploading ? 'Uploading...' : 'Save Product'}
                </button>
                <button className="bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-colors">
                    Back
                </button>
            </div>
        </div>
    );
};

export default AddProduct;