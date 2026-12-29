const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const ModelFile = require('../models/ModelFile')

const router = express.Router()

const uploadsDir = path.join(__dirname, '..', 'uploads')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir)

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, `${unique}${path.extname(file.originalname)}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    if (ext !== '.glb' && ext !== '.gltf') {
      return cb(new Error('Only .glb and .gltf files are allowed'))
    }
    cb(null, true)
  }
})

router.post('/upload', (req, res) => {
  upload.single('model')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message })
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    try {
      const fileUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`
      const saved = await ModelFile.create({
        originalName: req.file.originalname,
        filename: req.file.filename,
        fileUrl,
        size: req.file.size
      })
      res.json({ fileUrl: saved.fileUrl, filename: saved.filename })
    } catch (e) {
      res.status(500).json({ error: e.message })
    }
  })
})

module.exports = router