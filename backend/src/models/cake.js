import mongoose from "mongoose";

const cakeSchema = new mongoose.Schema(
  {
    cakeName: { type: String, required: true },
    cakeFlavour: { type: String, required: true },
    price: { type: Number, required: true },
    weight: { type: String, required: true },
    availability: { type: Boolean, default: true },
    category: { type: String, required: true },
    imageUrl: { type: String },
    rating: { type: Number, min: 0, max: 5, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Cake", cakeSchema);
