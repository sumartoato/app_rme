//routes/jenis_tindakan.js
import express from 'express';
import * as jenis_tindakanCrtl from '../controller/jenis_tindakan.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Jenis Tindakan
 *     description: Jenis Tindakan API
 */

/**
 * @swagger
 * /jenis_tindakan/getall:
 *   get:
 *     summary: Get Jenis Tindakan
 *     security: [{ cookieAuth: [] }]
 *     tags: [Jenis Tindakan]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,jenis_tindakanCrtl.getall);

export default router;
