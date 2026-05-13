import { model, Schema } from "mongoose";

export type TEnroll = {
  userId: string;
  courseId: string;
  status: boolean;
};

const enrollSchema = new Schema<TEnroll>(
  {
    userId: {
      type: String,
      required: true,
    },
    courseId: {
      type: String,
      required: true,
      ref: "Course",
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Enroll = model("Enroll", enrollSchema);
