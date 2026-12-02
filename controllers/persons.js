const Person = require('../models/person')
const personRouter = require('express').Router()



personRouter.get('/', (req, res, next) => {
  Person.find({})
    .then((persons) => {
      res.json(persons)
    })
    .catch((error) => next(error))
})


personRouter.get('/:id', (req, res, next) => {
  Person.findById(req.params.id)
    .then((person) => {
      if (person) {
        res.json(person)
      } else {
        res.status(404).end()
      }
    })
    .catch((error) => next(error))
})

personRouter.post('/', (req, res, next) => {
  const { name, number } = req.body

  const person = new Person({ name, number })

  person
    .save()
    .then((savedPerson) => {
      res.status(201).json(savedPerson)
    })
    .catch((error) => next(error))
})

personRouter.put('/:id', (req, res, next) => {
  const { name, number } = req.body

  Person.findById(req.params.id)
    .then((person) => {
      if (!person) {
        return res.status(404).send({ error: 'Person not found' })
      }
      person.name = name
      person.number = number

      return person.save().then((updatedPerson) => res.json(updatedPerson))
    })
    .catch((error) => next(error))
})

personRouter.delete('/:id', (req, res, next) => {
  const id = req.params.id
  Person.findByIdAndDelete(id)
    .then(() => {
      res.status(204).end()
    })
    .catch((error) => next(error))
})


module.exports = personRouter