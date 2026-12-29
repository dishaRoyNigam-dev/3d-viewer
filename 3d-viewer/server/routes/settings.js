const express = require('express')
const Settings = require('../models/Settings')

const router = express.Router()

// Save (or update latest) settings
router.post('/', async (req, res) => {
  try {
    const { background, wireframe, modelUrl } = req.body
    const settings = await Settings.create({
      background,
      wireframe,
      modelUrl,
      timestamp: new Date()
    })
    res.json(settings)
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// Fetch latest settings
router.get('/', async (req, res) => {
  try {
    const latest = await Settings.findOne().sort({ timestamp: -1 })
    if (!latest) return res.json(null)
    res.json(latest)
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

module.exports = router