import { useState, useEffect } from 'react';
import { sweetsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import SweetCard from '../components/SweetCard';
import toast from 'react-hot-toast';

import AdminPanel from '../components/AdminPanel';
import { Search, Filter, LogOut, Candy } from 'lucide-react';


const CATEGORIES = [
  "chocolate", "candy", "cookies", "cakes", "pastries",
  "ice cream", "milk made", "dry fruits", "baked", "others"
];

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchSweets();
  }, []);

  useEffect(() => {
    filterSweets();
  }, [sweets, searchQuery, selectedCategory, priceRange]);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getAll();
      setSweets(response.data);

      const uniqueCategories = [...new Set(response.data.map(s => s.category).filter(Boolean))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error fetching sweets:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterSweets = () => {
    let filtered = [...sweets];

    if (searchQuery) {
      filtered = filtered.filter(sweet =>
        sweet.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(sweet => sweet.category === selectedCategory);
    }

    if (priceRange.min !== '') {
      filtered = filtered.filter(sweet => parseFloat(sweet.price) >= parseFloat(priceRange.min));
    }

    if (priceRange.max !== '') {
      filtered = filtered.filter(sweet => parseFloat(sweet.price) <= parseFloat(priceRange.max));
    }

    setFilteredSweets(filtered);
  };

  const handlePurchase = async (sweetId) => {
    try {
      await sweetsAPI.purchase(sweetId);
      fetchSweets();
      toast.success('Purchase successful!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Purchase failed');
    }
  };

  const handleDelete = async (sweetId) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) return;

    try {
      await sweetsAPI.delete(sweetId);
      fetchSweets();
      toast.success('Sweet deleted successfully');
    } catch (error) {
      toast.error('Failed to delete sweet');
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setShowAdminPanel(true);
  };

  const handleAdminPanelClose = () => {
    setShowAdminPanel(false);
    setEditingSweet(null);
    fetchSweets();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b-2 border-pink-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-3 rounded-full">
                <Candy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Sweet Shop
                </h1>
                <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isAdmin() && (
                <button
                  onClick={() => setShowAdminPanel(true)}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-6 py-2 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all"
                >
                  Admin Panel
                </button>
              )}
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-red-500 text-white font-semibold px-6 py-2 rounded-xl hover:bg-red-600 transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-8 border-2 border-pink-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search sweets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              />
            </div>



            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min ₹"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                className="w-24 px-3 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Max ₹"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                className="w-24 px-3 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
            <Filter className="w-4 h-4" />
            <span>Showing {filteredSweets.length} of {sweets.length} sweets</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-pink-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading sweets...</p>
          </div>
        ) : filteredSweets.length === 0 ? (
          <div className="text-center py-12">
            <Candy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">No sweets found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSweets.map((sweet) => (
              <SweetCard
                key={sweet._id || sweet.id}
                sweet={sweet}
                onPurchase={handlePurchase}
                isAdmin={isAdmin()}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {showAdminPanel && (
        <AdminPanel
          onClose={handleAdminPanelClose}
          editingSweet={editingSweet}
        />
      )}
    </div>
  );
};

export default Dashboard;
