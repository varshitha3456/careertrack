export const validateOrigin = (req, res, next) => {
    const origin = req.headers.origin;

    const allowedOrigin =
        process.env.CLIENT_URL || "http://localhost:5173";

    const safeMethods = ["GET", "HEAD", "OPTIONS"];

    if (
        !safeMethods.includes(req.method) &&
        origin &&
        origin !== allowedOrigin
    ) {
        return res.status(403).json({
            message: "Origin not allowed"
        });
    }

    next();
};