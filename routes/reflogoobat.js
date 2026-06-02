//routes/reflogoobat.js
import express from 'express';
import * as reflogoobatCrtl from '../controller/reflogoobat.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Reflogoobat
 *     description: Ref Logo Obat API
 */

/**
 * @swagger
 * /reflogoobat/getall:
 *   get:
 *     summary: Get Reflogoobat (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Reflogoobat]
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
 *           example: LOGO
 *         required: false
 *         description: Filter berdasarkan info
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, reflogoobatCrtl.getall);

/**
 * @swagger
 * /reflogoobat/getalls:
 *   get:
 *     summary: Get All Reflogoobat (No Pagination)
 *     security:
 *       - cookieAuth: []
 *     tags: [Reflogoobat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getalls', validateToken, reflogoobatCrtl.getalls);

/**
 * @swagger
 * /reflogoobat/insert:
 *   post:
 *     summary: Create new Reflogoobat
 *     security:
 *       - cookieAuth: []
 *     tags: [Reflogoobat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - info
 *             properties:
 *               info:
 *                 type: string
 *                 example: LOGO OBAT A
 *                 description: Informasi logo obat (wajib)
 *               create_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang membuat
 *               update_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang mengupdate
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, reflogoobatCrtl.create);

/**
 * @swagger
 * /reflogoobat/update/{id}:
 *   put:
 *     summary: Update Reflogoobat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Reflogoobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Reflogoobat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               info:
 *                 type: string
 *                 example: LOGO OBAT A UPDATE
 *                 description: Informasi logo obat
 *               update_user:
 *                 type: string
 *                 example: admin_update
 *                 description: User yang mengupdate
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, reflogoobatCrtl.update);

/**
 * @swagger
 * /reflogoobat/delete/{id}:
 *   delete:
 *     summary: Delete Reflogoobat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Reflogoobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Reflogoobat
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, reflogoobatCrtl.remove);

export default router;
