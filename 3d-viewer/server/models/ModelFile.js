const mongoose = require('mongoose')

const modelFileSchema = new mongoose.Schema({
  originalName: String,
  filename: String,
  fileUrl: String,
  size: Number,
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('ModelFile', modelFileSchema)