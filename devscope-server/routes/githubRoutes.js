const express = require('express');
const router = express.Router();
const { getRepoStats } = require('../controllers/githubController');
const validate = require('../middlewares/validator');
const { z } = require('zod');

const githubSchema = z.object({
  params: z.object({
    owner: z.string().min(1),
    repo: z.string().min(1)
  })
});

router.get('/:owner/:repo', validate(githubSchema), getRepoStats);

module.exports = router;
