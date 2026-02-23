//routes/satuan.js
import express from 'express';
import * as satuanCrtl from '../controller/satuan.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Satuan
 *     description: Satuan API
 */

/**
 * @swagger
 * /satuan/getall:
 *   get:
 *     summary: Get Satuan
 *     security: [{ cookieAuth: [] }]
 *     tags: [Satuan]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,satuanCrtl.getall);

export default router;
