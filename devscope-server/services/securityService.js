const axios = require('axios');
const headerAnalyzer = require('../utils/headerAnalyzer');

exports.checkHeaders = async (url) => {
    if (!url.startsWith('http')) {
        url = 'https://' + url;
    }
    try {
        const response = await axios.get(url, { validateStatus: () => true });
        const headers = Object.keys(response.headers).reduce((acc, key) => {
            acc[key.toLowerCase()] = response.headers[key];
            return acc;
        }, {});
        
        const securityHeaders = headerAnalyzer.analyzeSecurityHeaders(headers);
        return {
            url,
            https: url.startsWith('https') ? true : false,
            ...securityHeaders
        };
    } catch (err) {
        throw new Error("Unable to fetch URL for security check");
    }
};
