import express from "express";
import { CourseControllers } from "./course.controller";
import { adminGuard } from "../../middlewares/auth";

const router = express.Router();

router.post("/create-course", adminGuard, CourseControllers.createCourse);
router.get("/", CourseControllers.getAllCourses);
router.get("/:id", CourseControllers.getSingleCourse);
router.delete("/:id", adminGuard, CourseControllers.deleteCourse);

export const CourseRoutes = router;
