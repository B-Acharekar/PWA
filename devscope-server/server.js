const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const env = require('./config/env');
const logger = require('./config/logger');
const errorHandler = require('./middlewares/errorHandler');
const rateLimiter = require('./middlewares/rateLimiter');

const scanRoutes = require('./routes/scanRoutes');
const performanceRoutes = require('./routes/performanceRoutes');
const securityRoutes = require('./routes/securityRoutes');
const githubRoutes = require('./routes/githubRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Security and Logging Middlewares
app.use(helmet());
app.use(cors({ origin: env.frontendUrl }));
app.use(express.json());

// Morgan logger stream
const morganFormat = env.env === 'development' ? 'dev' : 'combined';
app.use(morgan(morganFormat, { stream: { write: message => logger.info(message.trim()) } }));

// Global Rate Limiter
app.use(rateLimiter);

// Routes
app.use('/api/scan', scanRoutes);
app.use('/api/performance', performanceRoutes);
app.use('/api/security', securityRoutes);
app.use('/api/github', githubRoutes);
app.use('/api/ai', aiRoutes);

// Error Handler
app.use(errorHandler);

app.listen(env.port, () => {
    logger.info(`Server running on port ${env.port} in ${env.env} mode`);
});
