import { useState, useEffect } from "react";
import { Plus, UploadCloud, Eye, Pencil, Trash } from "lucide-react";
import { db, storage } from "../firebaseConfig";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";

const SliderManagement = () => {
  const [openModal, setOpenModal] = useState(false);
  const [sliders, setSliders] = useState([]);

  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [previewSlide, setPreviewSlide] = useState(null);
  const [editSlide, setEditSlide] = useState(null);
  const [deleteSlide, setDeleteSlide] = useState(null);

  const [editImagePreview, setEditImagePreview] = useState(null);
  const [editImageFile, setEditImageFile] = useState(null);

  const handleEditImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditImageFile(file);
      setEditImagePreview(URL.createObjectURL(file));
    }
  };

  // Fetch sliders Live
  useEffect(() => {
    const q = query(collection(db, "Sliders"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const slidersData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSliders(slidersData);
    });

    return () => unsubscribe();
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAddSlider = async () => {
    if (!title || !desc || !imageFile) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const imgRef = ref(storage, `Sliders/${Date.now()}-${imageFile.name}`);
      await uploadBytes(imgRef, imageFile);
      const imageUrl = await getDownloadURL(imgRef);

      await addDoc(collection(db, "Sliders"), {
        title,
        subTitle,
        desc,
        imageUrl,
        createdAt: Date.now(),
      });

      setTitle("");
      setSubTitle("");
      setDesc("");
      setImagePreview(null);
      setImageFile(null);
      setOpenModal(false);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="p-6 font-family bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-blue-950">Slider Management</h2>

        <button
          onClick={() => setOpenModal(true)}
          className="flex items-center gap-2 border border-red-100 bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-600 hover:text-white transition-all shadow-sm"
        >
          <Plus size={18} /> Add Slider
        </button>
      </div>

      {/* ADD SLIDER POPUP */}
      {openModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[500px] p-6 rounded-2xl shadow-2xl animate-fadeIn border border-slate-100">
            <h3 className="text-xl font-bold mb-5 text-blue-950">
              Add New Slide
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full mt-1 bg-slate-50 border border-slate-200 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 text-gray-600"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  SubTitle
                </label>
                <input
                  type="text"
                  className="w-full mt-1 bg-slate-50 border border-slate-200 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 text-gray-600"
                  value={subTitle}
                  onChange={(e) => setSubTitle(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-bold text-slate-500 uppercase">
                Description
              </label>
              <textarea
                className="w-full mt-1 bg-slate-50 border border-slate-200 p-2 text-gray-600
                rounded-lg h-20 focus:outline-none focus:ring-2 focus:ring-blue-100"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              ></textarea>
            </div>

            <div className="mt-4">
              <label className="text-xs font-bold text-slate-500 uppercase">
                Slider Image
              </label>

              <div className="flex items-center gap-3 mt-2">
                <label
                  className="flex items-center gap-2 cursor-pointer bg-slate-50
                 hover:bg-slate-100 px-4 py-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-600 transition-colors "
                >
                  <UploadCloud size={18} />
                  Upload Image
                  <input type="file" className="hidden" onChange={handleImage} />
                </label>
              </div>

              <div className="mt-4 w-full h-40 bg-slate-50 border border-dashed border-slate-300 flex justify-center items-center rounded-xl overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-slate-400 flex flex-col items-center">
                    <UploadCloud size={30} />
                    <p className="text-xs font-bold mt-2">Click "Upload Image"</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg font-bold text-sm transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleAddSlider}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white rounded-lg font-bold text-sm transition-colors shadow-md"
              >
                Add Slider
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SLIDER LIST */}
      <div className="mt-8 space-y-4">
        {sliders.map((item, index) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 p-4 rounded-xl flex justify-between items-start shadow-sm hover:shadow-md transition-all group"
          >
            <div>
              <h4 className="font-bold text-blue-900 text-lg mb-1">
                Slider {index + 1}
              </h4>
              <p className="text-sm font-bold text-slate-700">
                Title: <span className="font-normal">{item.title}</span>
              </p>
              <p className="text-sm text-slate-500 max-w-md">{item.desc}</p>
            </div>

            <img
              src={item.imageUrl}
              className="w-40 h-24 object-cover rounded-lg bg-slate-100 border border-slate-100"
            />

            <div className="flex gap-2">
              <button
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                onClick={() => setPreviewSlide(item)}
              >
                <Eye size={20} />
              </button>
              <button
                className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-colors"
                onClick={() => setEditSlide(item)}
              >
                <Pencil size={20} />
              </button>
              <button
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                onClick={() => setDeleteSlide(item)}
              >
                <Trash size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PREVIEW POPUP */}
      {previewSlide && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[600px] p-6 rounded-2xl shadow-2xl animate-fadeIn">
            <div className="relative w-full h-64 rounded-xl overflow-hidden mb-6 shadow-md">
              <img src={previewSlide.imageUrl} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-bold text-2xl">{previewSlide.title}</h4>
                <p className="text-white/80 text-sm font-medium">{previewSlide.subTitle}</p>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              {previewSlide.desc}
            </p>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setPreviewSlide(null)}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT POPUP */}
      {editSlide && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center 
        items-center z-50">
          <div className="bg-white w-[500px] p-6 rounded-2xl shadow-2xl 
h-[500px] overflow-y-auto border border-slate-200 
scrollbar-thin scrollbar-track-slate-100 scrollbar-thumb-slate-100">
            <h3 className="text-xl font-bold mb-5 text-blue-950">Edit Slide</h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full mt-1 bg-slate-50 border border-slate-200 p-2 rounded-lg
                  text-black"
                  value={editSlide.title}
                  onChange={(e) =>
                    setEditSlide({ ...editSlide, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  SubTitle
                </label>
                <input
                  type="text"
                  className="w-full mt-1 bg-slate-50 border border-slate-200 p-2 
                  text-black rounded-lg"
                  value={editSlide.subTitle}
                  onChange={(e) =>
                    setEditSlide({ ...editSlide, subTitle: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Description
                </label>
                <textarea
                  className="w-full mt-1 bg-slate-50 border border-slate-200 p-2 
                  rounded-lg h-34 text-black"
                  value={editSlide.desc}
                  onChange={(e) =>
                    setEditSlide({ ...editSlide, desc: e.target.value })
                  }
                ></textarea>
              </div>
            </div>

            {/* EDIT IMAGE */}
            <div className="mt-4">
              <label className="text-xs font-bold text-slate-500 uppercase">
                Slider Image
              </label>

              <div className="flex items-center gap-3 mt-2">
                <label
                  className="flex items-center gap-2 cursor-pointer bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-600 transition-colors"
                >
                  <UploadCloud size={18} />
                  Change Image
                  <input type="file" className="hidden" onChange={handleEditImage} />
                </label>
              </div>

              <div className="mt-4 w-full h-40 bg-slate-50 border border-dashed border-slate-300 flex justify-center items-center rounded-xl overflow-hidden">
                {editImagePreview ? (
                  <img src={editImagePreview} className="w-full h-full object-cover" />
                ) : (
                  <img src={editSlide.imageUrl} className="w-full h-full object-cover" />
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setEditSlide(null);
                  setEditImagePreview(null);
                  setEditImageFile(null);
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-lg text-sm"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  let newImageUrl = editSlide.imageUrl;

                  if (editImageFile) {
                    const oldRef = ref(storage, editSlide.imageUrl);
                    await deleteObject(oldRef).catch(() => null);

                    const imgRef = ref(
                      storage,
                      `Sliders/${Date.now()}-${editImageFile.name}`
                    );
                    await uploadBytes(imgRef, editImageFile);
                    newImageUrl = await getDownloadURL(imgRef);
                  }

                  await updateDoc(doc(db, "Sliders", editSlide.id), {
                    title: editSlide.title,
                    subTitle: editSlide.subTitle,
                    desc: editSlide.desc,
                    imageUrl: newImageUrl,
                  });

                  setEditImagePreview(null);
                  setEditImageFile(null);
                  setEditSlide(null);
                }}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-sm shadow-md"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE POPUP */}
      {deleteSlide && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[400px] p-6 rounded-2xl text-center shadow-xl">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash size={32} />
            </div>

            <h3 className="text-lg font-bold mb-2 text-slate-800">
              Delete Slider?
            </h3>
            <p className="text-slate-500 mb-6 text-sm">
              Are you sure you want to delete{" "}
              <b className="text-slate-800">{deleteSlide.title}</b>? This action
              cannot be undone.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteSlide(null)}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  const fileRef = ref(storage, deleteSlide.imageUrl);
                  await deleteObject(fileRef).catch(() => null);

                  await deleteDoc(doc(db, "Sliders", deleteSlide.id));

                  setDeleteSlide(null);
                }}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-sm shadow-md transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default SliderManagement;
