export const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode >= 400 ? res.statusCode : 500;

    console.error("API Error:", {
        method: req.method,
        path: req.originalUrl,
        message: err?.message
    });

    res.status(statusCode).json({
        success: false,
        status: "error",
        message: process.env.NODE_ENV === "production"
            ? "An unexpected error occurred. Please try again later."
            : err?.message || "An unexpected error occurred."
    });
};