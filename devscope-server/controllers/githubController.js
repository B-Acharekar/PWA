const githubService = require('../services/githubService');

exports.getRepoStats = async (req, res, next) => {
    try {
        const { owner, repo } = req.params;
        if (!owner || !repo) {
            return res.status(400).json({ success: false, error: 'Owner and repo are required' });
        }
        const data = await githubService.fetchRepoDetails(owner, repo);
        res.status(200).json({ success: true, data });
    } catch (error) {
        next(error);
    }
};
