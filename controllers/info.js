const infoRouter = require('express').Router()
const Person = require('../models/person')

infoRouter.get('/', (req, res, next) => {
  Person.countDocuments({})
    .then((count) => {
      res.send(
        `<p>Phonebook has info for ${count} people</p><p>${new Date()}</p>`,
      )
    })
    .catch((error) => next(error))
})


module.exports = infoRouter