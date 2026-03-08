const logger = require('../config/logger');

const errorHandler = (err, req, res, next) => {
    logger.error(`${err.status || 500} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
    
    if (err.stack) {
        logger.error(err.stack);
    }

    res.status(err.status || 500).json({
        success: false,
        error: req.app.get('env') === 'development' ? err.message : 'Internal Server Error'
    });
};

module.exports = errorHandler;
