//routes/kodemovingpo.js
import express from 'express';
import * as kodemovingpoCrtl from '../controller/kodemovingpo.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Kode Moving PO
 *     description: Kode Moving PO API
 */

/**
 * @swagger
 * /kodemovingpo/getall:
 *   get:
 *     summary: Get Kode Moving PO
 *     security: [{ cookieAuth: [] }]
 *     tags: [Kode Moving PO]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,kodemovingpoCrtl.getall);

export default router;
