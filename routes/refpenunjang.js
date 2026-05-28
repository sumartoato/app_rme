//routes/refpenunjang.js
import express from 'express';
import * as refpenunjangCrtl from '../controller/refpenunjang.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refpenunjang
 *     description: Refpenunjang API
 */

/**
 * @swagger
 * /refpenunjang/getall:
 *   get:
 *     summary: Get Refpenunjang (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpenunjang]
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
 *           example: PENUNJANG
 *         required: false
 *         description: Filter berdasarkan nama
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refpenunjangCrtl.getall);

/**
 * @swagger
 * /refpenunjang/insert:
 *   post:
 *     summary: Create new Refpenunjang
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpenunjang]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *             properties:
 *               nama:
 *                 type: string
 *                 example: PENUNJANG RADIOLOGI
 *                 description: Nama penunjang (wajib)
 *               id_jenis:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis penunjang
 *               hjual:
 *                 type: number
 *                 example: 75000
 *                 description: Harga jual
 *               IsActive:
 *                 type: integer
 *                 example: 1
 *                 description: Status aktif (0/1)
 *               hjual_jamkes:
 *                 type: number
 *                 example: 65000
 *                 description: Harga jual jamkes
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, refpenunjangCrtl.create);

/**
 * @swagger
 * /refpenunjang/update/{id}:
 *   put:
 *     summary: Update Refpenunjang by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpenunjang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refpenunjang
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nama:
 *                 type: string
 *                 example: PENUNJANG RADIOLOGI UPDATE
 *                 description: Nama penunjang
 *               id_jenis:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis penunjang
 *               hjual:
 *                 type: number
 *                 example: 80000
 *                 description: Harga jual
 *               IsActive:
 *                 type: integer
 *                 example: 1
 *                 description: Status aktif (0/1)
 *               hjual_jamkes:
 *                 type: number
 *                 example: 70000
 *                 description: Harga jual jamkes
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refpenunjangCrtl.update);

/**
 * @swagger
 * /refpenunjang/delete/{id}:
 *   delete:
 *     summary: Delete Refpenunjang by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpenunjang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refpenunjang
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refpenunjangCrtl.remove);

export default router;
