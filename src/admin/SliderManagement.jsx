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
    <div className="p-6 font-family">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Slider Management</h2>

        <button
          onClick={() => setOpenModal(true)}
          className="flex items-center gap-1 border border-orange-400 bg-orange-50 px-4 py-2 rounded text-sm"
        >
          <Plus size={16} /> Add Slider
        </button>
      </div>

      {/* ADD SLIDER POPUP */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[500px] p-6 rounded-xl shadow-xl animate-fadeIn">

            <h3 className="text-lg font-semibold mb-5">Add New Slide</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Title</label>
                <input
                  type="text"
                  className="w-full mt-1 bg-gray-100 p-2 rounded"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">SubTitle</label>
                <input
                  type="text"
                  className="w-full mt-1 bg-gray-100 p-2 rounded"
                  value={subTitle}
                  onChange={(e) => setSubTitle(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm">Description</label>
              <textarea
                className="w-full mt-1 bg-gray-100 p-2 rounded h-20"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              ></textarea>
            </div>

            <div className="mt-4">
              <label className="text-sm">Slider Image</label>

              <div className="flex items-center gap-3 mt-2">
                <label className="flex items-center gap-2 cursor-pointer bg-gray-100 px-4 py-2 rounded border">
                  <UploadCloud size={18} />
                  Upload Image
                  <input type="file" className="hidden" onChange={handleImage} />
                </label>
              </div>

              <div className="mt-4 w-full h-40 bg-gray-100 flex justify-center items-center rounded">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    className="w-full h-full object-cover rounded"
                  />
                ) : (
                  <div className="text-gray-500 flex flex-col items-center">
                    <UploadCloud size={30} />
                    <p>Click "Upload Image"</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleAddSlider}
                className="px-4 py-2 bg-orange-500 text-white rounded cursor-pointer"
              >
                Add Slider
              </button>
            </div>

          </div>
        </div>
      )}

      {/* SLIDER LIST */}
      <div className="mt-10 space-y-5">
        {sliders.map((item, index) => (
          <div
            key={item.id}
            className="bg-gray-200 p-4 rounded-lg flex justify-between items-start"
          >
            <div>
              <h4 className="font-semibold">Slider {index + 1}</h4>
              <p>Title: {item.title}</p>
              <p>Desc: {item.desc}</p>
            </div>

            <img
              src={item.imageUrl}
              className="w-40 h-24 object-cover rounded bg-white"
            />

            <div className="flex gap-3 mt-2">
              <Eye className="cursor-pointer" onClick={() => setPreviewSlide(item)} />
              <Pencil className="cursor-pointer" onClick={() => setEditSlide(item)} />
              <Trash className="cursor-pointer text-red-600" onClick={() => setDeleteSlide(item)} />
            </div>
          </div>
        ))}
      </div>

      {/* PREVIEW POPUP */}
      {previewSlide && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white w-[500px] p-6 rounded-xl shadow-xl">

            <img
              src={previewSlide.imageUrl}
              className="w-full h-60 object-cover rounded mb-4"
            />

            <h4 className="font-bold text-xl mb-2">{previewSlide.title}</h4>
            <p className="text-gray-600">{previewSlide.subTitle}</p>
            <p className="mt-2">{previewSlide.desc}</p>

            <button
              onClick={() => setPreviewSlide(null)}
              className="mt-5 px-5 py-2 bg-red-500 text-white rounded"
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* EDIT POPUP */}
      {editSlide && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-[500px] p-6 rounded-xl shadow-xl">

            <h3 className="text-lg font-semibold mb-5">Edit Slide</h3>

            <input
              type="text"
              className="w-full bg-gray-100 p-2 rounded mb-3"
              value={editSlide.title}
              onChange={(e) =>
                setEditSlide({ ...editSlide, title: e.target.value })
              }
            />

            <input
              type="text"
              className="w-full bg-gray-100 p-2 rounded mb-3"
              value={editSlide.subTitle}
              onChange={(e) =>
                setEditSlide({ ...editSlide, subTitle: e.target.value })
              }
            />

            <textarea
              className="w-full bg-gray-100 p-2 rounded h-20"
              value={editSlide.desc}
              onChange={(e) =>
                setEditSlide({ ...editSlide, desc: e.target.value })
              }
            ></textarea>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setEditSlide(null)}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  await updateDoc(doc(db, "Sliders", editSlide.id), {
                    title: editSlide.title,
                    subTitle: editSlide.subTitle,
                    desc: editSlide.desc,
                  });
                  setEditSlide(null);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DELETE POPUP */}
      {deleteSlide && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white w-[400px] p-6 rounded-xl text-center shadow-xl">

            <h3 className="text-lg font-semibold mb-3">Delete Slider?</h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete <b>{deleteSlide.title}</b>?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteSlide(null)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  // Delete image from storage
                  const fileRef = ref(storage, deleteSlide.imageUrl);
                  await deleteObject(fileRef).catch(() => null);

                  // Delete Firestore record
                  await deleteDoc(doc(db, "Sliders", deleteSlide.id));

                  setDeleteSlide(null);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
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
