const mongoose = require('mongoose');
// Subdocument Schema for order items
const orderItemSchema = new mongoose.Schema({
productId: {
type: mongoose.Schema.Types.ObjectId,
required: [true, 'Product ID is required'],
ref: 'Product'
},
quantity: {
type: Number,
required: [true, 'Quantity is required'],
min: [1, 'Quantity must be greater than zero']
},
price: {
type: Number,
required: [true, 'Price is required'],
min: [1, 'Price must be greater than zero']
}
});
// Main Order Schema

const orderSchema = new mongoose.Schema({
customerName: {
type: String,
required: [true, 'Customer name is required']
},
orderDate: {
type: Date,
default: Date.now
},
orderItems: {
type: [orderItemSchema],
validate: [array => array.length > 0, 'Order must have at least one item']
},
totalAmount: {
type: Number,
required: true,
min: [0, 'Total amount must be positive']
}
});
// Auto-calculate totalAmount before saving
orderSchema.pre('save', function (next) {
this.totalAmount = this.orderItems.reduce(
(sum, item) => sum + item.quantity * item.price,
0
);
next();
});
module.exports = mongoose.model('Order', orderSchema);