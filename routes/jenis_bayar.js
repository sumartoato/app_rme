//routes/goldarah.js
import express from 'express';
import * as jenis_bayarCrtl from '../controller/jenis_bayar.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Jenis Bayar
 *     description: Jenis Bayar API
 */

/**
 * @swagger
 * /jenis_bayar/getall:
 *   get:
 *     summary: Get Jenis Bayar
 *     security: [{ cookieAuth: [] }]
 *     tags: [Jenis Bayar]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,jenis_bayarCrtl.getall);

export default router;
