import { query } from "../db.js";

export class NoteRepository {
    async create({ title, content, userId }) {
        const sql = `
            INSERT INTO notes (title, content, user_id) 
            VALUES ($1, $2, $3) 
            RETURNING *;
        `;
        const { rows } = await query(sql, [title, content, userId]);
        return rows[0];
    }

    async findByUserId(userId) {
        const sql = "SELECT * FROM notes WHERE user_id = $1 ORDER BY created_at DESC";
        const { rows } = await query(sql, [userId]);
        return rows;
    }

    async findById(id) {
        const sql = "SELECT * FROM notes WHERE id = $1";
        const { rows } = await query(sql, [id]);
        return rows[0];
    }

    async update(id, userId, { title, content }) {
        const sql = `
            UPDATE notes 
            SET title = $1, content = $2, updated_at = CURRENT_TIMESTAMP
            WHERE id = $3 AND user_id = $4
            RETURNING *;
        `;
        const { rows } = await query(sql, [title, content, id, userId]);
        return rows[0];
    }

    async delete(id, userId) {
        const sql = "DELETE FROM notes WHERE id = $1 AND user_id = $2 RETURNING id;";
        const { rows } = await query(sql, [id, userId]);
        return rows.length > 0;
    }
}