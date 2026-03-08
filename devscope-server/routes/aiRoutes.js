const express = require('express');
const router = express.Router();
const { analyzeError } = require('../controllers/aiController');
const validate = require('../middlewares/validator');
const { z } = require('zod');

const aiSchema = z.object({
  body: z.object({
    errorLog: z.string().min(1, "Error log cannot be empty"),
    codeSnippet: z.string().optional()
  })
});

router.post('/analyze', validate(aiSchema), analyzeError);

module.exports = router;
