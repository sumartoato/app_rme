//routes/refperujukotc.js
import express from 'express';
import * as refperujukotcCrtl from '../controller/refperujukotc.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refperujukotc
 *     description: Ref Perujuk OTC API
 */

/**
 * @swagger
 * /refperujukotc/getall:
 *   get:
 *     summary: Get Ref Perujuk OTC (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refperujukotc]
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
 *           example: Dr. ADE
 *         required: false
 *         description: Filter berdasarkan nama perujuk
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refperujukotcCrtl.getall);

/**
 * @swagger
 * /refperujukotc/insert:
 *   post:
 *     summary: Create new Ref Perujuk OTC
 *     security:
 *       - cookieAuth: []
 *     tags: [Refperujukotc]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Nama
 *             properties:
 *               Nama:
 *                 type: string
 *                 example: Dr. ADE PRATAMA
 *                 description: Nama perujuk (wajib)
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, refperujukotcCrtl.create);

/**
 * @swagger
 * /refperujukotc/update/{id}:
 *   put:
 *     summary: Update Ref Perujuk OTC by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refperujukotc]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Perujuk OTC
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Nama:
 *                 type: string
 *                 example: Dr. ADE PRATAMA (UPDATED)
 *                 description: Nama perujuk
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refperujukotcCrtl.update);

/**
 * @swagger
 * /refperujukotc/delete/{id}:
 *   delete:
 *     summary: Delete Ref Perujuk OTC by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refperujukotc]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Perujuk OTC
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refperujukotcCrtl.remove);

export default router;
