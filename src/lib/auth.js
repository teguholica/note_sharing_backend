import { betterAuth } from "better-auth";
import { pool } from "../db.js";
import { bearer } from "better-auth/plugins";

export const auth = betterAuth({
    database: pool,

    plugins: [
        bearer()
    ],

    emailAndPassword: {
        enabled: true,
        autoSignIn: true,
    },

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
    },

    session: {
        expiresIn: 60 * 60 * 24 * 7, // 1 week
        updateAge: 60 * 60 * 24,     // Update session every day
        cookieCache: {
            enabled: true,
            maxAge: 5 * 60, // Cache session for 5 minutes for performance
        }
    },

    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "user",
            },
        },
    },
});