if (process.env.NODE_ENV !== 'production') {
  require('node:dns').setServers(['1.1.1.1', '8.8.8.8'])
}

const mongoose = require('mongoose')

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 3,
    required: true,
  },
  number: {
    type: String,
    minlength: 8,
    required: true,
    validate: {
      validator: (v) => /\d{2,3}-\d+/.test(v),
      message: (props) =>
        `${props.value} is not a valid phone number like 123-456789!`,
    },
  },
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

module.exports = mongoose.model('Person', personSchema)
