const { Octokit } = require('@octokit/rest');
const axios = require('axios');
const octokit = new Octokit(); 

exports.fetchRepoDetails = async (owner, repo) => {
    try {
        const { data: repoData } = await octokit.rest.repos.get({
            owner,
            repo,
        });

        const { data: languages } = await octokit.rest.repos.listLanguages({
            owner,
            repo,
        });

        let dependencies = {};
        const packageJsonUrlMain = `https://raw.githubusercontent.com/${owner}/${repo}/main/package.json`;
        const packageJsonUrlMaster = `https://raw.githubusercontent.com/${owner}/${repo}/master/package.json`;

        try {
            const pkgData = await axios.get(packageJsonUrlMain);
            dependencies = pkgData.data.dependencies || {};
        } catch(e) {
            try {
                const pkgData2 = await axios.get(packageJsonUrlMaster);
                dependencies = pkgData2.data.dependencies || {};
            } catch(e2) {}
        }

        return {
            name: repoData.name,
            description: repoData.description,
            stars: repoData.stargazers_count,
            forks: repoData.forks_count,
            languages,
            dependencies,
            url: repoData.html_url
        };
    } catch(err) {
        throw new Error("GitHub Repo not found or rate limit exceeded: " + err.message);
    }
};
