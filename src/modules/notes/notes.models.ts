import { Schema, model } from "mongoose";

export type TNote = {
  title: string;
  content: string;
  userId: string;
};

const noteSchema = new Schema<TNote>(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Note = model("Note", noteSchema);
