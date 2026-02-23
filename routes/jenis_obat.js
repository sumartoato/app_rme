//routes/jenis_obat.js
import express from 'express';
import * as jenis_obatCrtl from '../controller/jenis_obat.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Jenis Obat
 *     description: Jenis Obat API
 */

/**
 * @swagger
 * /jenis_obat/getall:
 *   get:
 *     summary: Get Jenis Obat
 *     security: [{ cookieAuth: [] }]
 *     tags: [Jenis Obat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,jenis_obatCrtl.getall);

export default router;
