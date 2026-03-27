import express from "express";
import { isAuthenticated, isOptionalAuthenticated } from "../middleware/auth.middleware.js";

export const noteRouter = (noteController) => {
    const router = express.Router();

    router.get("/", isAuthenticated, noteController.getUserNotes);
    router.get("/:id", isAuthenticated, noteController.getNoteById);
    router.get("/view/:id", isOptionalAuthenticated, noteController.viewNote);
    router.post("/", isAuthenticated, noteController.createNote);
    router.put("/:id", isAuthenticated, noteController.updateNote);
    router.delete("/:id", isAuthenticated, noteController.deleteNote);

    return router;
};