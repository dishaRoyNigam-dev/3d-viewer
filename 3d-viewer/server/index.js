require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const path = require('path')

const modelsRouter = require('./routes/models')
const settingsRouter = require('./routes/settings')

const app = express()

app.use(cors())
app.use(express.json())

// uploads folder ko static serve karo taaki fileUrl accessible ho
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/models', modelsRouter)
app.use('/api/settings', settingsRouter)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log(`Server running on ${PORT}`))
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message)
    process.exit(1)
  })