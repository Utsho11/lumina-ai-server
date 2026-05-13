import express from "express";
import { UserRoutes } from "../modules/users/user.route";
import { AIRoutes } from "../modules/ai/ai.route";
import { CourseRoutes } from "../modules/courses/course.route";
import { QuizRoutes } from "../modules/quizes/quizes.routes";
import { NoteRoutes } from "../modules/notes/notes.routes";
import { EnrollRoutes } from "../modules/enroll/enroll.routes";
import { BlogRoutes } from "../modules/blogs/blog.routes";

const router = express.Router();

router.use("/users", UserRoutes);
router.use("/ai", AIRoutes);
router.use("/courses", CourseRoutes);
router.use("/quizzes", QuizRoutes);
router.use("/notes", NoteRoutes);
router.use("/enrolls", EnrollRoutes);
router.use("/blogs", BlogRoutes);

export default router;