const puppeteer = require('puppeteer');
const cheerio = require('cheerio');
const axios = require('axios');
const techDetector = require('../utils/techDetector');
const headerAnalyzer = require('../utils/headerAnalyzer');

exports.scanUrl = async (url) => {
    if (!url.startsWith('http')) {
        url = 'https://' + url;
    }

    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    try {
        const page = await browser.newPage();
        
        // Grab headers via axios bypasses puppeteer complexities for raw headers
        const response = await axios.get(url, { validateStatus: () => true });
        const headers = Object.keys(response.headers).reduce((acc, key) => {
            acc[key.toLowerCase()] = response.headers[key];
            return acc;
        }, {});

        await page.goto(url, { waitUntil: 'domcontentloaded' });
        const title = await page.title();
        const html = await page.content();
        const $ = cheerio.load(html);

        const metaTags = [];
        $('meta').each((i, el) => {
            const name = $(el).attr('name') || $(el).attr('property');
            if (name) {
                metaTags.push({
                    name: name,
                    content: $(el).attr('content')
                });
            }
        });

        const technologies = techDetector.detectTechnologies(html, headers);
        const securityHeaders = headerAnalyzer.analyzeSecurityHeaders(headers);

        const assets = {
            images: $('img').length,
            scripts: $('script').length,
            stylesheets: $('link[rel="stylesheet"]').length,
            links: $('a').length,
            iframes: $('iframe').length,
        };

        const seo = {
            titleLength: title.length,
            description: $('meta[name="description"]').attr('content') || null,
            canonical: $('link[rel="canonical"]').attr('href') || null,
            h1Count: $('h1').length,
        };

        return {
            title,
            seo,
            assets,
            headers,
            metaTags,
            technologies,
            securityHeaders
        };
    } finally {
        await browser.close();
    }
};
