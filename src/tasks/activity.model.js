
import mongoose from "mongoose";

const { Schema } = mongoose;

const activitySchema = new Schema(
  {
    task: {
      type: Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    organization: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      required: true,
      enum: [
        "created",
        "updated",
        "assigned",
        "statusChanged",
        "commentAdded",
        "deleted",
      ],
    },
    details: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Activity", activitySchema);
