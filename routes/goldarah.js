//routes/goldarah.js
import express from 'express';
import * as goldarahCrtl from '../controller/goldarah.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Golongan Darah
 *     description: Golongan Darah API
 */

/**
 * @swagger
 * /goldarah/getall:
 *   get:
 *     summary: Get Golongan Darah
 *     security: [{ cookieAuth: [] }]
 *     tags: [Golongan Darah]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,goldarahCrtl.getall);

export default router;
