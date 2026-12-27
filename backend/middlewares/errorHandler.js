function errorHandler(err, req, res, next) {

    console.error(err.stack);

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        message: statusCode >= 500
            ? "Une erreur interne est survenue."
            : err.message
    });

}

module.exports = errorHandler;