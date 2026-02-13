import { Plus, Moon, Sun } from 'lucide-react';

const Navbar = ({ darkMode, toggleDark, onAddClick }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800">
    <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">M</div>
        <h1 className="text-3xl font-semibold tracking-tighter">Marketly</h1>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={toggleDark} className="p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>
        <button 
          onClick={onAddClick}
          className="flex items-center gap-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-7 py-3 rounded-3xl font-semibold hover:scale-105 active:scale-95 transition shadow-lg"
        >
          <Plus size={20} /> Post Listing
        </button>
      </div>
    </div>
  </nav>
);

export default Navbar;