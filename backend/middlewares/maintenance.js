function maintenance(req, res, next) {

    return res.status(503).json({
        message: "Le service est temporairement indisponible pour maintenance."
    });

}

module.exports = maintenance;