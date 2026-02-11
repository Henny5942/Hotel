const mongoose = require("mongoose");
const serviceSchema = new mongoose.Schema({
  serviceId: {},
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  active:{
    type:Boolean,
    default:true
  },
  workingHours: {
    sunday: { open: String, close: String },
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    sabbath: { open: String, close: String },
  },
});

module.exports = mongoose.model("Service", serviceSchema);
