//routes/refjamkes.js
import express from 'express';
import * as refjamkesCrtl from '../controller/refjamkes.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refjamkes
 *     description: Refjamkes API
 */

/**
 * @swagger
 * /refjamkes/getall:
 *   get:
 *     summary: Get Ref Jaminan Kesehatan (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refjamkes]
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
 *           example: BPJS
 *         required: false
 *         description: Filter berdasarkan nama
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refjamkesCrtl.getall);

/**
 * @swagger
 * /refjamkes/insert:
 *   post:
 *     summary: Create new Ref Jaminan Kesehatan
 *     security:
 *       - cookieAuth: []
 *     tags: [Refjamkes]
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
 *                 example: BPJS KESEHATAN
 *                 description: Nama jaminan kesehatan (wajib)
 *               alamat:
 *                 type: string
 *                 example: Jl. Merdeka No. 1
 *                 description: Alamat
 *               telp:
 *                 type: string
 *                 example: 021-1234567
 *                 description: Nomor telepon
 *               fax:
 *                 type: string
 *                 example: 021-7654321
 *                 description: Nomor fax
 *               create_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang membuat
 *               update_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang mengupdate
 *               isActive:
 *                 type: integer
 *                 example: 1
 *                 description: Status aktif (0/1)
 *               JamkesType:
 *                 type: integer
 *                 example: 1
 *                 description: Tipe jamkes
 *               status_limit:
 *                 type: integer
 *                 example: 0
 *                 description: Status limit (0/1)
 *               limit:
 *                 type: number
 *                 example: 1000000
 *                 description: Nilai limit
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, refjamkesCrtl.create);

/**
 * @swagger
 * /refjamkes/update/{id}:
 *   put:
 *     summary: Update Ref Jaminan Kesehatan by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refjamkes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Jaminan Kesehatan
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nama:
 *                 type: string
 *                 example: BPJS KESEHATAN UPDATE
 *                 description: Nama jaminan kesehatan
 *               alamat:
 *                 type: string
 *                 example: Jl. Merdeka No. 2
 *                 description: Alamat
 *               telp:
 *                 type: string
 *                 example: 021-1234567
 *                 description: Nomor telepon
 *               fax:
 *                 type: string
 *                 example: 021-7654321
 *                 description: Nomor fax
 *               update_user:
 *                 type: string
 *                 example: admin_update
 *                 description: User yang mengupdate
 *               isActive:
 *                 type: integer
 *                 example: 1
 *                 description: Status aktif (0/1)
 *               JamkesType:
 *                 type: integer
 *                 example: 2
 *                 description: Tipe jamkes
 *               status_limit:
 *                 type: integer
 *                 example: 1
 *                 description: Status limit (0/1)
 *               limit:
 *                 type: number
 *                 example: 2000000
 *                 description: Nilai limit
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refjamkesCrtl.update);

/**
 * @swagger
 * /refjamkes/delete/{id}:
 *   delete:
 *     summary: Delete Ref Jaminan Kesehatan by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refjamkes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Jaminan Kesehatan
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refjamkesCrtl.remove);

export default router;
