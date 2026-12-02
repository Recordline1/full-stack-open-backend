const express = require('express')
const mongoose = require('mongoose')
const logger = require('./utils/logger')
const config = require('./utils/config')
const midleware = require('./utils/middleware')
const personRouter = require('./controllers/persons')
const infoRouter = require('./controllers/info')

const app = express()

logger.info('connecting to MongoDB')
mongoose
  .connect(config.MONGODB_URI, { family: 4 })
  .then(() => {
    logger.info('connected to MongoDB')
  })
  .catch((error) => {
    logger.error('error connecting to MongoDB:', error.message)
  })

app.use(express.json())
app.use(midleware.requestLogger)
app.use('/api/persons', personRouter)
app.use('/api/info', infoRouter)
app.use(midleware.unknownEndpoint)
app.use(midleware.errorHandler)

module.exports = app
