/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    // 1. Create a custom Type for sharing levels
    pgm.createType('sharing_level', ['private', 'public', 'link_only', 'selected']);

    // 2. Create the Notes Table
    pgm.createTable('notes', {
        id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()')
        },
        title: { type: 'text', notNull: true },
        content: { type: 'text' },
        user_id: {
            type: 'text',
            notNull: true,
            references: '"user"', 
            onDelete: 'CASCADE'
        },
        sharing_type: { 
            type: 'sharing_level', 
            notNull: true, 
            default: 'private' 
        },
        created_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
        updated_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
    });

    // 3. Create Note Shares Table (for 'selected' multi-user sharing)
    pgm.createTable('note_shares', {
        id: 'id',
        note_id: {
            type: 'uuid',
            notNull: true,
            references: 'notes',
            onDelete: 'CASCADE'
        },
        shared_with_user_id: {
            type: 'text',
            notNull: true,
            references: '"user"',
            onDelete: 'CASCADE'
        },
        shared_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp')
        }
    });

    // Indexes for performance
    pgm.createIndex('notes', 'user_id');
    pgm.createIndex('note_shares', ['note_id', 'shared_with_user_id'], { unique: true });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('note_shares');
    pgm.dropTable('notes');
    pgm.dropType('sharing_level');
};