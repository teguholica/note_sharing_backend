export class NoteController {
    constructor(noteService) {
        this.noteService = noteService;
    }

    getUserNotes = async (req, res) => {
        try {
            const notes = await this.noteService.getUserNotes(req.user.id);
            res.json(notes);
        } catch (err) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    };

    getNoteById = async (req, res) => {
        try {
            const note = await this.noteService.getNoteById(req.params.id, req.user.id);
            res.json(note);
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    };

    createNote = async (req, res) => {
        try {
            const note = await this.noteService.createNote(req.user.id, req.body);
            res.status(201).json(note);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };

    updateNote = async (req, res) => {
        try {
            const updatedNote = await this.noteService.updateNote(
                req.params.id,
                req.user.id,
                req.body
            );
            res.json(updatedNote);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };

    deleteNote = async (req, res) => {
        try {
            const result = await this.noteService.deleteNote(req.params.id, req.user.id);
            res.json(result);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };

    viewNote = async (req, res) => {
        try {
            const currentUserId = req.user?.id || null;

            const note = await this.noteService.getNoteWithAccessCheck(
                req.params.id,
                currentUserId
            );

            res.json(note);
        } catch (err) {
            const statusCode = err.message.includes("not found") ? 404 : 403;
            res.status(statusCode).json({ error: err.message });
        }
    };
}