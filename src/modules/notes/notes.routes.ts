import express from "express";
import { noteControllers } from "./notes.controllers";

const router = express.Router();

router.post("/create-note", noteControllers.createNote);
router.get("/", noteControllers.getAllNotees);
router.get("/:id", noteControllers.getSingleNote);
router.delete("/:id", noteControllers.deleteNote);

export const NoteRoutes = router;