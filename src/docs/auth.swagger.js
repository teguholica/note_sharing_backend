export const authPaths = {
  "/api/auth/sign-up/email": {
    post: {
      summary: "Sign up with Email",
      tags: ["Auth"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["email", "password", "name"],
              properties: {
                name: { type: "string", example: "Test User" },
                email: { type: "string", example: "test@mail.com" },
                password: { type: "string", example: "secretpassword" },
              },
            },
          },
        },
      },
      responses: {
        200: { 
          description: "User registered successfully",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthResponse" }
            }
          }
        },
      },
    },
  },
  "/api/auth/sign-in/email": {
    post: {
      summary: "Sign in with Email",
      tags: ["Auth"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["email", "password"],
              properties: {
                email: { type: "string", example: "test@mail.com" },
                password: { type: "string", example: "secretpassword" },
              },
            },
          },
        },
      },
      responses: {
        200: { 
          description: "Login success",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthResponse" }
            }
          }
        },
        401: { description: "Invalid credentials" }
      },
    },
  },
  "/api/auth/sign-out": {
    post: {
      summary: "Logout user",
      tags: ["Auth"],
      responses: {
        200: { description: "Logged out successfully" },
      },
    },
  },
};

export const authSchemas = {
  User: {
    type: "object",
    properties: {
      id: { type: "string" },
      email: { type: "string" },
      name: { type: "string" },
      role: { type: "string" },
      emailVerified: { type: "boolean" },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },
  AuthResponse: {
    type: "object",
    properties: {
      token: { type: "string", description: "Opaque session token for Bearer auth" },
      user: { $ref: "#/components/schemas/User" },
    },
  },
};