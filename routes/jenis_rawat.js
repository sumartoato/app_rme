//routes/jenis_rawat.js
import express from 'express';
import * as jenis_rawatCrtl from '../controller/jenis_rawat.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Jenis Rawat
 *     description: Jenis Rawat API
 */

/**
 * @swagger
 * /jenis_rawat/getall:
 *   get:
 *     summary: Get Jenis Rawat
 *     security: [{ cookieAuth: [] }]
 *     tags: [Jenis Rawat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,jenis_rawatCrtl.getall);

export default router;
