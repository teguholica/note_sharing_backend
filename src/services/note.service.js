export class NoteService {
    constructor(noteRepository) {
        this.noteRepository = noteRepository;
    }

    async getUserNotes(userId) {
        return await this.noteRepository.findByUserId(userId);
    }

    async getNoteById(id, userId) {
        const note = await this.noteRepository.findById(id);

        if (!note || note.user_id !== userId) {
            throw new Error("Note not found or unauthorized");
        }
        return note;
    }

    async createNote(userId, noteData) {
        if (!noteData.title || noteData.title.trim() === "") {
            throw new Error("Title is required");
        }

        return await this.noteRepository.create({
            ...noteData,
            userId
        });
    }

    async updateNote(id, userId, noteData) {
        if (!noteData.title) throw new Error("Title cannot be empty");

        const updatedNote = await this.noteRepository.update(id, userId, noteData);

        if (!updatedNote) {
            throw new Error("Note not found or unauthorized to update");
        }

        return updatedNote;
    }

    async deleteNote(id, userId) {
        const success = await this.noteRepository.delete(id, userId);

        if (!success) {
            throw new Error("Note not found or unauthorized to delete");
        }

        return { message: "Note deleted successfully" };
    }

    async getNoteWithAccessCheck(noteId, userId) {
        const note = await this.noteRepository.findById(noteId);
        if (!note) throw new Error("Note not found");

        if (userId && note.user_id === userId) return note;

        if (note.sharing_type === 'public' || note.sharing_type === 'link_only') {
            return note;
        }

        if (note.sharing_type === 'selected' && userId) {
            const hasAccess = await this.noteRepository.isSharedWith(noteId, userId);
            if (hasAccess) return note;
        }

        throw new Error("Access denied: This note is private");
    }
}