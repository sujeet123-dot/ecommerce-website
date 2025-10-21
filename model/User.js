const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
  firstName: {type: String, required: true},
  lastName: {type: String, required: true},
  email: {type: String, required: true},
  password: {type: String, required: true},
  userType: {type: String, required: true, enum: ['customer', 'seller']},
  cart: [{type: mongoose.Schema.Types.ObjectId, ref: 'Product', default: []}],
  orders: [{type: mongoose.Schema.Types.ObjectId, ref: 'Order', default: []}],
  createdAt: {type: Date, default: Date.now},
})

module.exports = mongoose.model("User", userSchema);