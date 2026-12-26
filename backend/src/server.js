import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/index.js';
import { generalLimiter } from './middleware/rateLimit.js';
import { isSupabaseConfigured } from './config/supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;
app.set('trust proxy', 1);
app.disable('x-powered-by');

const allowedOrigins = [
  ...new Set([
    process.env.FRONTEND_URL,
    'http://localhost:5173',
    'http://localhost',
    'https://localhost',
    'capacitor://localhost'
  ].filter(Boolean))
];

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'yojana-setu-backend',
    supabase_configured: isSupabaseConfigured(),
    ml_service_url: process.env.ML_SERVICE_URL || 'http://localhost:8000'
  });
});

app.use(generalLimiter);
app.use('/api', apiRoutes);

// Global error handler (never leaks secrets or stack traces in production)
app.use((err, req, res, next) => {
  const status = err.status || 400;
  res.status(status).json({
    error: err.message || 'Unexpected server error.'
  });
});

app.listen(PORT, () => {
  console.log(`YOJANA SETU Backend listening on http://localhost:${PORT}`);
});
