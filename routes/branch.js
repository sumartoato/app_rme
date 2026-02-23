//routes/branch.js
import express from 'express';
import * as branchCrtl from '../controller/branch.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Branch
 *     description: Branch API
 */

/**
 * @swagger
 * /branch/getall:
 *   get:
 *     summary: Get Branch
 *     security: [{ cookieAuth: [] }]
 *     tags: [Branch]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall',validateToken,branchCrtl.getall);

export default router;
