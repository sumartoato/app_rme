//routes/status_kawin.js
import express from 'express';
import * as status_kawinCrtl from '../controller/status_kawin.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Status Kawin
 *     description: Status Kawin API
 */

/**
 * @swagger
 * /status_kawin/getall:
 *   get:
 *     summary: Get Status Kawin
 *     security: [{ cookieAuth: [] }]
 *     tags: [Status Kawin]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,status_kawinCrtl.getall);

export default router;
