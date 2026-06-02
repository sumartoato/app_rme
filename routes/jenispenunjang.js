//routes/jenispenunjang.js
import express from 'express';
import * as jenispenunjangCrtl from '../controller/jenispenunjang.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Jenis Penunjang
 *     description: Jenis Penunjang API
 */

/**
 * @swagger
 * /jenispenunjang/getall:
 *   get:
 *     summary: Get Jenis Penunjang
 *     security: [{ cookieAuth: [] }]
 *     tags: [Jenis Penunjang]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, jenispenunjangCrtl.getall);

export default router;
