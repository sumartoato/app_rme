//routes/branch.js
import express from 'express';
import * as distributor_obatCrtl from '../controller/distributor_obat.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Distributor Obat
 *     description: Distributor Obat API
 */

/**
 * @swagger
 * /distributor_obat/getall:
 *   get:
 *     summary: Get Distributor Obat
 *     security: [{ cookieAuth: [] }]
 *     tags: [Distributor Obat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,distributor_obatCrtl.getall);

export default router;
