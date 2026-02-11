// routes/readme.js
import express from 'express';
import fs from 'fs';
import path from 'path';
import { marked } from 'marked';

const router = express.Router();

router.get('/readme', (req, res) => {
  const filePath = path.resolve('README.md');

  if (!fs.existsSync(filePath)) {
    return res.status(404).send('README not found');
  }

  const md = fs.readFileSync(filePath, 'utf-8');
  const html = marked(md);

  res.send(`
    <html>
      <head>
        <title>README</title>
        <style>
          body { font-family: Arial; padding: 40px; }
          pre { background: #f4f4f4; padding: 10px; }
          code { color: #c7254e; }
        </style>
      </head>
      <body>
        ${html}
      </body>
    </html>
  `);
});

export default router;
