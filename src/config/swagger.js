import swaggerJsdoc from "swagger-jsdoc";
import { apiReference } from "@scalar/express-api-reference";
import { authPaths, authSchemas } from "../docs/auth.swagger.js";
import { notePaths } from "../docs/note.swagger.js";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Note Sharing API",
      version: "1.0.0",
      description: "Just for learn",
    },
    // Combine all path objects
    paths: {
      ...authPaths,
      ...notePaths,
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        ...authSchemas,
        Note: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            title: { type: "string" },
            content: { type: "string" },
            user_id: { type: "string" },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

export const setupDocs = (app) => {
  app.use(
    "/docs",
    apiReference({
      spec: { content: swaggerSpec },
      theme: "purple",
    })
  );
};