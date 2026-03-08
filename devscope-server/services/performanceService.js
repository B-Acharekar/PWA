const chromeLauncher = require("chrome-launcher");

exports.analyze = async (url) => {

    const lighthouse = (await import("lighthouse")).default;

    if (!url.startsWith("http")) {
        url = "https://" + url;
    }

    let chrome;

    try {
        chrome = await chromeLauncher.launch({
            chromeFlags: ["--headless", "--no-sandbox", "--disable-gpu"]
        });

        const options = {
            logLevel: "error",
            output: "json",
            onlyCategories: ["performance"],
            port: chrome.port
        };

        const runnerResult = await lighthouse(url, options);

        const audits = runnerResult.lhr.audits;

        return {
            fcp: audits["first-contentful-paint"]?.displayValue || "N/A",
            lcp: audits["largest-contentful-paint"]?.displayValue || "N/A",
            tti: audits["interactive"]?.displayValue || "N/A",
            score: Math.round(runnerResult.lhr.categories.performance.score * 100)
        };

    } catch (err) {

        console.error("Lighthouse error:", err);

        return {
            fcp: "N/A",
            lcp: "N/A",
            tti: "N/A",
            score: 0,
            error: err.message
        };

    } finally {

        if (chrome) {
            await chrome.kill();
        }

    }
};