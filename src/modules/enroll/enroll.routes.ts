import express from "express";
import { enrollControllers } from "./enroll.controllers";

const router = express.Router();

router.post("/create-enroll", enrollControllers.createEnroll);
router.get("/", enrollControllers.getAllEnrolls);

export const EnrollRoutes = router;