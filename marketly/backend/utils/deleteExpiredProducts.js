const cron = require('node-cron');
const Product = require('../models/Product');

cron.schedule('0 * * * *', async () => {   // every hour
  try {
    await Product.deleteMany({ expiresAt: { $lt: new Date() } });
    console.log('Expired products cleaned →', new Date().toISOString());
  } catch (e) {
    console.error(e);
  }
});