function errorHandler(err, req, res, next) {
    const statusCode = err.statusCode || 500;
    console.error(`[error] ${req.method} ${req.path} -> ${statusCode}`);

    res.status(statusCode).json({
        message: statusCode >= 500
            ? 'Une erreur interne est survenue.'
            : err.message,
    });
}

module.exports = errorHandler;
