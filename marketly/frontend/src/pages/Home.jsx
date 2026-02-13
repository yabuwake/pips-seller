import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import AddProductModal from '../components/AddProductModal';
import ProductDetailModal from '../components/ProductDetailModal';
import Navbar from '../components/Navbar';   // if you want it here too

const categories = ['All', 'Electronics', 'Vehicles', 'Real Estate', 'Fashion', 'Furniture', 'Mobile Phones', 'Jobs', 'Services', 'Others'];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addOpen, setAddOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState({ show: false, msg: '' });

  const showToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 2800);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const filtered = products.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'All' || p.category === selectedCategory)
  );

  const openDetail = (product) => {
    setSelectedProduct(product);
    setDetailOpen(true);
  };

  const Skeleton = () => (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden animate-pulse">
      <div className="h-64 bg-zinc-200 dark:bg-zinc-800" />
      <div className="p-6 space-y-3">
        <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded-2xl w-4/5" />
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2" />
      </div>
    </div>
  );

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      {/* Hero */}
      <div className="pt-24 pb-20 bg-gradient-to-br from-white to-zinc-100 dark:from-zinc-950 dark:to-zinc-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none">
            Sell Anything.<br />Fast. Simple.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">No Signup.</span>
          </h1>
          <p className="mt-8 text-2xl text-zinc-600 dark:text-zinc-400">Post in seconds • Auto-expires in 7 days</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAddOpen(true)}
            className="mt-12 px-12 py-5 text-xl font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-3xl shadow-2xl hover:shadow-indigo-500/30 transition"
          >
            ➕ Post Your Product Now
          </motion.button>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="sticky top-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl border-b border-zinc-200 dark:border-zinc-800 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search listings..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="flex-1 px-8 py-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-3xl text-lg focus:outline-none focus:border-indigo-500"
          />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-8 py-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-3xl text-lg focus:outline-none"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-4xl font-semibold tracking-tight">Latest Listings</h2>
          <p className="text-zinc-500">{filtered.length} active</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {filtered.map((product, i) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <ProductCard product={product} onClick={openDetail} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AddProductModal 
        isOpen={addOpen} 
        onClose={() => setAddOpen(false)} 
        onSuccess={() => { fetchProducts(); showToast('Product posted successfully!'); }} 
      />

      <ProductDetailModal 
        isOpen={detailOpen} 
        onClose={() => setDetailOpen(false)} 
        product={selectedProduct} 
      />

      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-3 z-[100]"
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;