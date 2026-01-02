const mongoose = require('mongoose');

const PaymentMethodSchema = new mongoose.Schema({
  userId: { type: String, required: true},
  type: { type: String, required: true },
  provider: { type: String, required: true },
  accountNumber: { type: String, required: true },
  expiryDate: { type: String },
  isDefault: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('PaymentMethod', PaymentMethodSchema);
