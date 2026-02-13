import { motion } from 'framer-motion';

const timeAgo = (date) => {
  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);
  const intervals = [
    { label: 'y', seconds: 31536000 },
    { label: 'mo', seconds: 2592000 },
    { label: 'd', seconds: 86400 },
    { label: 'h', seconds: 3600 },
    { label: 'm', seconds: 60 }
  ];
  for (const { label, seconds: s } of intervals) {
    const interval = Math.floor(seconds / s);
    if (interval > 0) return `${interval}${label} ago`;
  }
  return 'just now';
};

const ProductCard = ({ product, onClick }) => {
  const daysLeft = Math.max(0, Math.ceil((new Date(product.expiresAt) - Date.now()) / (86400000)));

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={() => onClick(product)}
      className="group bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl cursor-pointer"
    >
      <div className="relative">
        <img src={`http://localhost:5000${product.images[0]}`} className="w-full h-64 object-cover" alt={product.title} />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-zinc-900/90 text-xs font-medium px-4 py-1.5 rounded-full backdrop-blur">
          Expires in {daysLeft} day{daysLeft !== 1 && 's'}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-semibold text-2xl leading-tight line-clamp-2">{product.title}</h3>
          <p className="text-3xl font-bold text-indigo-600 whitespace-nowrap"> ${product.price}</p>
        </div>

        <span className="inline-block mt-4 px-5 py-1 bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-sm rounded-full">
          {product.category}
        </span>

        <div className="mt-6 flex justify-between text-sm text-zinc-500 dark:text-zinc-400">
          <div>{product.sellerName} • {product.location}</div>
          <div>{timeAgo(product.createdAt)}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;