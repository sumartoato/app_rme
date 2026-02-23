//routes/golongan_obat.js
import express from 'express';
import * as golongan_obatCrtl from '../controller/golongan_obat.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Golongan Obat
 *     description: Golongan Obat API
 */

/**
 * @swagger
 * /golongan_obat/getall:
 *   get:
 *     summary: Get Golongan Obat
 *     security: [{ cookieAuth: [] }]
 *     tags: [Golongan Obat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,golongan_obatCrtl.getall);

export default router;
