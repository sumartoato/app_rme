//routes/branch.js
import express from 'express';
import * as icdCrtl from '../controller/icd.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: ICD
 *     description: ICD API
 */

/**
 * @swagger
 * /icd/getall:
 *   get:
 *     summary: Get ICD (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [ICD]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         required: false
 *         description: Nomor halaman (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 50
 *         required: false
 *         description: Jumlah data per halaman
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: A00
 *         required: false
 *         description: Filter berdasarkan code atau description
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,icdCrtl.getall);

export default router;
