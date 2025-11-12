const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: { type: String, required: [true, "'name' is required"] },
  quantity: { type: Number, required: [true, "'number' is required"], min: 1},
  category: { type: String, required: [true, "'category' is required"]}
});

module.exports = mongoose.model('Item', itemSchema);
