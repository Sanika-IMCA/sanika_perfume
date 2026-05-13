import mongoose from 'mongoose'

const OrderSchema = new mongoose.Schema({
  email: { type: String, required: true },
  firstname: { type: String, default: "Guest" },
  items: [{
    id: Number,
    name: String,
    price: Number,
    quantity: Number
  }],
  amount: { type: Number, required: true },
  txnid: { type: String, required: true },
  status: { type: String, default: 'PENDING' }, // PENDING, COMPLETED, FAILED
}, { timestamps: true })

export default mongoose.models.Order || mongoose.model('Order', OrderSchema)
