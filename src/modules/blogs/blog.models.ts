import { model, Schema } from "mongoose";

export type TBlog = {
  _id?: string;
  title: string;
  content: string;
  author: string;
  image: string;
};

const BlogSchema = new Schema<TBlog>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export const Blog = model("Blog", BlogSchema);
