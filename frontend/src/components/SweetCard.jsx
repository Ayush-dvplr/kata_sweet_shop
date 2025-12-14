import { ShoppingCart, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const SweetCard = ({ sweet, onPurchase, isAdmin, onEdit, onDelete }) => {
  const [imageError, setImageError] = useState(false);
  const [purchasing, setPurchasing] = useState(false);

  const placeholderImage = 'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=400';

  const handlePurchase = async () => {
    setPurchasing(true);
    await onPurchase(sweet._id || sweet.id);
    setPurchasing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden border-2 border-pink-100">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
        <img
          src={imageError ? placeholderImage : (sweet.images && sweet.images.length > 0 ? sweet.images[0] : sweet.image) || placeholderImage}
          alt={sweet.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
        {sweet.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{sweet.name}</h3>

        {sweet.category && (
          <span className="inline-block bg-pink-100 text-pink-700 text-xs px-3 py-1 rounded-full mb-2">
            {sweet.category}
          </span>
        )}

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-pink-600">
            ₹{parseFloat(sweet.price).toFixed(2)}
          </span>
          <span className="text-gray-600">
            Stock: <span className="font-semibold">{sweet.stock}</span>
          </span>
        </div>

        {sweet.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{sweet.description}</p>
        )}

        <div className="flex gap-2">
          {!isAdmin && (
            <button
              onClick={handlePurchase}
              disabled={sweet.stock === 0 || purchasing}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-2 px-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              {purchasing ? 'Purchasing...' : 'Purchase'}
            </button>
          )}

          {isAdmin && (
            <>
              <button
                onClick={() => onEdit(sweet)}
                className="flex-1 bg-blue-500 text-white font-semibold py-2 px-4 rounded-xl hover:bg-blue-600 transition-all"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(sweet._id || sweet.id)}
                className="flex-1 bg-red-500 text-white font-semibold py-2 px-4 rounded-xl hover:bg-red-600 transition-all"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SweetCard;
