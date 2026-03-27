import { auth } from "../lib/auth.js";

export const isAuthenticated = async (req, res, next) => {
    const session = await auth.api.getSession({ headers: req.headers });
    
    if (!session) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    req.user = session.user;
    req.session = session;
    next();
};

export const isOptionalAuthenticated = async (req, res, next) => {
    const session = await auth.api.getSession({ headers: req.headers });
    
    if (session) {
        req.user = session.user;
        req.session = session;
    }
    
    next();
};