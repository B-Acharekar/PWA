const express = require('express');
const router = express.Router();
const { scanSecurity } = require('../controllers/securityController');
const validate = require('../middlewares/validator');
const { z } = require('zod');

const secSchema = z.object({
  body: z.object({
    url: z.string().url("Must be a valid URL")
  })
});

router.post('/', validate(secSchema), scanSecurity);

module.exports = router;
