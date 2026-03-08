const express = require('express');
const router = express.Router();
const { analyzePerformance } = require('../controllers/performanceController');
const validate = require('../middlewares/validator');
const { z } = require('zod');

const perfSchema = z.object({
  body: z.object({
    url: z.string().url("Must be a valid URL")
  })
});

router.post('/', validate(perfSchema), analyzePerformance);

module.exports = router;
