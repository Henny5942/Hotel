const mongoose= require("mongoose")
const reservationSchema = new mongoose.Schema({
  guestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Guest",
    required: true,
  },
  checkInDate: { 
    type: Date,
    required: true 
},
  checkOutDate: { 
    type: Date, 
    required: true 
},
  status: {
    type: String,
    enum: ["pending", "confirmed", "checked_in", "checked_out", "cancelled","no_show"],
    default: "confirmed",
  },
  rooms: [
    {
      roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
      pricePerNight: Number,
    },
  ],
  services: [
    {
      serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service" },
      name: String,
      quantity: Number,
      servicesPrice: Number,
    },
  ],
  totalPrice: Number,
  
},{timestamps:true});

module.exports = mongoose.model("Reservation", reservationSchema);
