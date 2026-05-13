import express from "express";
import { adminGuard } from "../../middlewares/auth";
import { QuizControllers } from "./quizes.controllers";

const router = express.Router();

router.post("/create-quiz", QuizControllers.createQuiz);
router.get("/", QuizControllers.getAllQuizes);
router.get("/:id", QuizControllers.getSingleQuiz);
router.delete("/:id", QuizControllers.deleteQuiz);

export const QuizRoutes = router;
