import { useState, useEffect } from 'react';
import { sweetsAPI, uploadAPI } from '../api/api';
import { X, Upload, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = [
  "chocolate", "candy", "cookies", "cakes", "pastries",
  "ice cream", "milk made", "dry fruits", "baked", "others"
];

const AdminPanel = ({ onClose, editingSweet }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    image: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [restockAmount, setRestockAmount] = useState('');

  useEffect(() => {
    if (editingSweet) {
      setFormData({
        name: editingSweet.name || '',
        price: editingSweet.price || '',
        stock: editingSweet.stock || '',
        category: editingSweet.category || '',
        description: editingSweet.description || '',
        image: (editingSweet.images && editingSweet.images.length > 0) ? editingSweet.images[0] : (editingSweet.image || ''),
      });
    }
  }, [editingSweet]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setUploading(true);

    try {
      const formDataUpload = new FormData();
      formDataUpload.append('image', file);

      const response = await uploadAPI.uploadImage(formDataUpload);
      setFormData({ ...formData, image: response.data.url });
      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error('Image upload failed');
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
    const submitData = {
      ...formData,
      images: formData.image ? [formData.image] : []
    };
    // remove the singular image field if you want to be clean, or backend ignores it.
    // simpler to just pass images array.

    // simpler to just pass images array.

      if (editingSweet) {
        await sweetsAPI.update(editingSweet._id || editingSweet.id, submitData);
        toast.success('Sweet updated successfully!');
      } else {
        await sweetsAPI.create(submitData);
        toast.success('Sweet created successfully!');
      }
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRestock = async () => {
    if (!editingSweet || !restockAmount) return;

    try {
      await sweetsAPI.restock(editingSweet._id || editingSweet.id, parseInt(restockAmount));
      toast.success('Stock updated successfully!');
      setRestockAmount('');
      onClose();
    } catch (error) {
      toast.error('Restock failed');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-pink-200">
        <div className="sticky top-0 bg-gradient-to-r from-pink-500 to-purple-600 text-white p-6 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-2xl font-bold">
            {editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
          </h2>
          <button
            onClick={onClose}
            className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Sweet Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              placeholder="e.g., Chocolate Truffle"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Price (₹)</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Stock</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none bg-white"
            >
              <option value="">Select Category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              placeholder="Describe your sweet..."
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Image</label>
            <div className="space-y-2">
              <input
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
                placeholder="Image URL"
              />
              <div className="flex items-center gap-2">
                <label className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-center gap-2 bg-pink-100 hover:bg-pink-200 text-pink-700 font-semibold py-3 px-4 rounded-xl transition-all border-2 border-pink-200">
                    <Upload className="w-5 h-5" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl border-2 border-pink-200"
                />
              )}
            </div>
          </div>

          {editingSweet && (
            <div className="border-t-2 border-pink-200 pt-4">
              <label className="block text-gray-700 font-semibold mb-2">Restock</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={restockAmount}
                  onChange={(e) => setRestockAmount(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
                  placeholder="Amount to add"
                />
                <button
                  type="button"
                  onClick={handleRestock}
                  className="bg-green-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-600 transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-400 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-3 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : editingSweet ? 'Update Sweet' : 'Create Sweet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPanel;
