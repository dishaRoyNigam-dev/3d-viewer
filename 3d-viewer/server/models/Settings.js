const mongoose = require('mongoose')

const settingsSchema = new mongoose.Schema({
  background: { type: String, default: '#111827' },
  wireframe: { type: Boolean, default: false },
  modelUrl: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Settings', settingsSchema)