import express from "express";
import { blogControllers } from "./blog.controllers";
import { adminGuard } from "../../middlewares/auth";

const router = express.Router();

router.post("/create-blog", adminGuard, blogControllers.createBlog);
router.get("/", blogControllers.getAllBlog);
router.get("/:id", blogControllers.getSingleBlog);
router.delete("/:id", adminGuard, blogControllers.deleteBlog);

export const BlogRoutes = router;
