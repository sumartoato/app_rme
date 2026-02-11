//routes/agama.js
import express from 'express';
import * as agamaCrtl from '../controller/agama.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Agama
 *     description: Agama API
 */

/**
 * @swagger
 * /agama/getall:
 *   get:
 *     summary: Get Agama
 *     security: [{ cookieAuth: [] }]
 *     tags: [Agama]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,agamaCrtl.getall);

export default router;
