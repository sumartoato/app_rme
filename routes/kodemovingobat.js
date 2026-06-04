//routes/kodemovingobat.js
import express from 'express';
import * as kodemovingobatCrtl from '../controller/kodemovingobat.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Kode Moving Obat
 *     description: Kode Moving Obat API
 */

/**
 * @swagger
 * /kodemovingobat/getall:
 *   get:
 *     summary: Get Kode Moving Obat
 *     security: [{ cookieAuth: [] }]
 *     tags: [Kode Moving Obat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,kodemovingobatCrtl.getall);

export default router;
