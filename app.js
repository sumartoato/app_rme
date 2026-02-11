//app.js
//console.log("APP.JS LOADED");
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

var  app = express();
app.use(helmet({
  contentSecurityPolicy: false  
}));
app.use(compression())
app.use(bodyParser.json({ limit: "200mb" }));
app.use(bodyParser.urlencoded({ extended:  true }));
app.use(cookieParser())

// ⬇️ TARUH BLOK INI DI SINI (ganti CORS lama kamu)
const allowedOrigins = process.env.CLIENT_DOMAIN
  ? process.env.CLIENT_DOMAIN.split(',').map(o => o.trim())
  : [];

//console.log('Allowed CORS Origins:', allowedOrigins); // optional debug

app.use(cors({
  origin: function (origin, callback) {
    // allow request tanpa origin (curl, server-to-server, swagger internal)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log('Blocked by CORS:', origin);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

/*let corsConfig = {
  origin: `${process.env.CLIENT_DOMAIN}`,
  credentials: true
};
app.use(cors(corsConfig));*/

app.use(url_root, routes);
//app.use(routes);
app.use((err, req, res, next) => {
  //logger.log('ERROR', err.stack)
  console.error("Global Error Handler:", err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.clientMessage || "Terjadi kesalahan pada server.",
        details: process.env.NODE_ENV === "development" ? err.message : undefined
    });

})
//console.log("APP.JS LOADED END");
export default app;