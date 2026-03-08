const securityService = require('../services/securityService');

exports.scanSecurity = async (req, res, next) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ success: false, error: 'URL is required' });
        }
        const data = await securityService.checkHeaders(url);
        res.status(200).json({ success: true, data });
    } catch (error) {
        next(error);
    }
};
