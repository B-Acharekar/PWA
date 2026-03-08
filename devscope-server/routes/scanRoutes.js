const express = require('express');
const router = express.Router();
const { scanWebsite } = require('../controllers/scanController');
const validate = require('../middlewares/validator');
const { z } = require('zod');

const scanSchema = z.object({
  body: z.object({
    url: z.string().url("Must be a valid URL")
  })
});

router.post('/', validate(scanSchema), scanWebsite);

module.exports = router;
