import { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { getAuth } from "@clerk/express";
import { blogServices } from "./blog.services";

const createBlog = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);
  const payload = req.body;
  payload.author = userId as string;
  const result = await blogServices.createBlogIntoDB(payload);

  sendResponse(res, {
    statusCode: 201,
    message: "Blog created successfully",
    data: result,
  });
};

const getAllBlog = async (req: Request, res: Response) => {
  const result = await blogServices.getAllBlogsFromDB();

  sendResponse(res, {
    statusCode: 200,
    message: "Blog retrieved successfully",
    data: result,
  });
};

const getSingleBlog = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await blogServices.getSingleBlogFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Blog retrieved successfully",
    data: result,
  });
};

const deleteBlog = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await blogServices.deleteBlogFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Blog deleted successfully",
    data: result,
  });
};

export const blogControllers = {
  createBlog,
  getAllBlog,
  getSingleBlog,
  deleteBlog,
};
