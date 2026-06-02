//routes/refsatuanobat.js
import express from 'express';
import * as refsatuanobatCrtl from '../controller/refsatuanobat.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refsatuanobat
 *     description: Ref Satuan Obat API
 */

/**
 * @swagger
 * /refsatuanobat/getall:
 *   get:
 *     summary: Get Refsatuanobat (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refsatuanobat]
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
 *           example: SATUAN
 *         required: false
 *         description: Filter berdasarkan info
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refsatuanobatCrtl.getall);

/**
 * @swagger
 * /refsatuanobat/getalls:
 *   get:
 *     summary: Get All Refsatuanobat (No Pagination)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refsatuanobat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getalls', validateToken, refsatuanobatCrtl.getalls);

/**
 * @swagger
 * /refsatuanobat/insert:
 *   post:
 *     summary: Create new Refsatuanobat
 *     security:
 *       - cookieAuth: []
 *     tags: [Refsatuanobat]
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
 *                 example: SATUAN OBAT A
 *                 description: Informasi satuan obat (wajib)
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
router.post('/insert', validateToken, refsatuanobatCrtl.create);

/**
 * @swagger
 * /refsatuanobat/update/{id}:
 *   put:
 *     summary: Update Refsatuanobat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refsatuanobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refsatuanobat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               info:
 *                 type: string
 *                 example: SATUAN OBAT A UPDATE
 *                 description: Informasi satuan obat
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
router.put('/update/:id', validateToken, refsatuanobatCrtl.update);

/**
 * @swagger
 * /refsatuanobat/delete/{id}:
 *   delete:
 *     summary: Delete Refsatuanobat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refsatuanobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refsatuanobat
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refsatuanobatCrtl.remove);

export default router;
