import mongoose from "mongoose";

const { Schema } = mongoose;

const organizationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },

    email: { type: String, required: true, unique: true },

    description: { type: String, default: "" },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Organization", organizationSchema);
