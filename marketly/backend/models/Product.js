const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    required: true, 
    enum: ['Electronics','Vehicles','Real Estate','Fashion','Furniture','Mobile Phones','Jobs','Services','Others'] 
  },
  images: [{ type: String, required: true }], // paths like /uploads/123.jpg
  sellerName: { type: String, required: true },
  phone: { type: String, required: true },
  location: { type: String, required: true },
  whatsapp: { type: String },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true }
});

productSchema.pre('save', function(next) {
  if (!this.expiresAt) {
    this.expiresAt = new Date(this.createdAt.getTime() + 7 * 24 * 60 * 60 * 1000);
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);