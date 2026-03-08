const scanService = require('../services/scannerService');

exports.scanWebsite = async (req, res, next) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ success: false, error: 'URL is required' });
        }
        const data = await scanService.scanUrl(url);
        res.status(200).json({ success: true, data });
    } catch (error) {
        next(error);
    }
};
