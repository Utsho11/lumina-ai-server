import express from "express";
import { UserControllers } from "./user.controller";

const router = express.Router();

router.post("/sync", UserControllers.syncUser);

export const UserRoutes = router;