//routes/gender.js
import express from 'express';
import * as genderCrtl from '../controller/gender.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Gender
 *     description: Jenis Kelamin API
 */


/**
 * @swagger
 * /gender/getgender:
 *   get:
 *     summary: Get Gender
 *     security: [{ cookieAuth: [] }]
 *     tags: [Gender]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getgender',validateToken, genderCrtl.genderall);

export default router;
