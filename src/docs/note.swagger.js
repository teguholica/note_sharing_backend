export const notePaths = {
  "/api/notes": {
    get: {
      summary: "Get all notes",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: "List of notes",
          content: {
            "application/json": {
              schema: { type: "array", items: { $ref: "#/components/schemas/Note" } }
            }
          }
        }
      }
    },
    post: {
      summary: "Create a new note",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["title"],
              properties: {
                title: { type: "string", example: "New Note" },
                content: { type: "string", example: "Note content here..." },
                sharing_type: { 
                  type: "string", 
                  enum: ["private", "public", "link_only", "selected"],
                  default: "private" 
                }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: "Note created",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Note" } } }
        }
      }
    }
  },
  "/api/notes/view/{id}": {
    get: {
      summary: "View shared note (Public/Link access)",
      description: "Allows viewing notes that are public, link_only, or shared with the authenticated user.",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }], // Optional in middleware, but keeping here for token testing
      parameters: [{ in: "path", name: "id", required: true, schema: { type: "string", format: "uuid" } }],
      responses: {
        200: { description: "Note found", content: { "application/json": { schema: { $ref: "#/components/schemas/Note" } } } },
        403: { description: "Access denied" },
        404: { description: "Not found" }
      }
    }
  },
  "/api/notes/{id}": {
    get: {
      summary: "Get note by ID (Owner only)",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }],
      parameters: [{ in: "path", name: "id", required: true, schema: { type: "string", format: "uuid" } }],
      responses: {
        200: { description: "Note found", content: { "application/json": { schema: { $ref: "#/components/schemas/Note" } } } },
        404: { description: "Not found" }
      }
    },
    put: {
      summary: "Update note content",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }],
      parameters: [{ in: "path", name: "id", required: true, schema: { type: "string", format: "uuid" } }],
      requestBody: {
        content: { 
          "application/json": { 
            schema: { 
              type: "object", 
              properties: { 
                title: { type: "string" }, 
                content: { type: "string" } 
              } 
            } 
          } 
        }
      },
      responses: {
        200: { description: "Updated" }
      }
    },
    delete: {
      summary: "Delete note",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }],
      parameters: [{ in: "path", name: "id", required: true, schema: { type: "string", format: "uuid" } }],
      responses: {
        200: { description: "Deleted" }
      }
    }
  },
  "/api/notes/{id}/sharing": {
    put: {
      summary: "Update note sharing settings",
      tags: ["Notes"],
      security: [{ bearerAuth: [] }],
      parameters: [{ in: "path", name: "id", required: true, schema: { type: "string", format: "uuid" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["type"],
              properties: {
                type: { 
                  type: "string", 
                  enum: ["private", "public", "link_only", "selected"],
                  example: "selected"
                },
                sharedWithEmails: { 
                  type: "array", 
                  items: { type: "string" },
                  example: ["friend@example.com"],
                  description: "Only used if type is 'selected'"
                }
              }
            }
          }
        }
      },
      responses: {
        200: { description: "Sharing settings updated" },
        400: { description: "Bad Request" }
      }
    }
  }
};