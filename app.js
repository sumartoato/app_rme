//app.js
import dotenv from 'dotenv';
import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import routes from './routes/index.js';

dotenv.config({ quiet: true });
const url_root = process.env.ROOT

var app = express();
app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(compression())
app.use(bodyParser.json({ limit: "200mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser())

console.log(process.env.CLIENT_DOMAIN);

const allowedOrigins = process.env.CLIENT_DOMAIN
  ? process.env.CLIENT_DOMAIN.split(',').map(o => o.trim())
  : [];

app.use(cors({
  origin: function (origin, callback) {
    // allow request tanpa origin (curl, server-to-server, swagger internal)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log('Blocked by CORS:', origin);
    // Return proper 403 instead of throwing error to global handler
    return callback(null, false);
  },
  credentials: true
}));

app.use(url_root, routes);

// Global error handler — always return detailed error info
app.use((err, req, res, next) => {
  console.error("Global Error Handler:", err);

  const statusCode = err.statusCode || 500;
  const message = err.clientMessage || err.message || "Terjadi kesalahan pada server.";
  const detail = err.detail || err.stack || null;

  res.status(statusCode).json({
    success: false,
    message: message,
    detail: detail
  });
});

export default app;