import express from "express";
import { auth } from "./lib/auth.js";
import { toNodeHandler } from "better-auth/node";
import { setupDocs } from "./config/swagger.js";
import { NoteRepository } from "./repositories/note.repository.js";
import { NoteService } from "./services/note.service.js";
import { NoteController } from "./controllers/note.controller.js";
import { noteRouter } from "./routes/note.routes.js";

const app = express();
app.use(express.json());

// Initialize Documentation
setupDocs(app); 

// Dependency Injection
const noteRepository = new NoteRepository();
const noteService = new NoteService(noteRepository);
const noteController = new NoteController(noteService);

// Routes
app.all("/api/auth/*path", toNodeHandler(auth));
app.use("/api/notes", noteRouter(noteController));

app.listen(5000, () => console.log("Server running on http://localhost:5000"));