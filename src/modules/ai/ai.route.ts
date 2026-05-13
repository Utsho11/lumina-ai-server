import express from "express";
import { AIControllers } from "./ai.controller";

const router = express.Router();

router.post("/summary", AIControllers.generateSummary);
router.post("/quiz", AIControllers.generateQuiz);

export const AIRoutes = router;