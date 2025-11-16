import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    proposer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    location: {
      city: { type: String, required: true },
      address: { type: String, required: true }
    },
    typesAccepted: { type: [String], default: [] },
    operatingHours: { type: String, required: true },
    availableDates: { type: [String], default: [] },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
    images: { type: [String], default: [] },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Service = mongoose.model("Service", serviceSchema);
