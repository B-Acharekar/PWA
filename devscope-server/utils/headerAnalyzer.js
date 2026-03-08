const analyzeSecurityHeaders = (headers) => {
    const defaultHeaders = {
        'strict-transport-security': false,
        'content-security-policy': false,
        'x-frame-options': false,
        'x-content-type-options': false,
        'x-xss-protection': false
    };

    const detected = {};
    for (const [key, value] of Object.entries(headers)) {
        if (defaultHeaders[key.toLowerCase()] !== undefined) {
            detected[key.toLowerCase()] = true;
        }
    }

    return {
        httpsOptions: Object.keys(defaultHeaders).map(h => ({
            name: h,
            present: !!detected[h.toLowerCase()],
        }))
    };
};
module.exports = { analyzeSecurityHeaders };
