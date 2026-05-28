//routes/reftindakan.js
import express from 'express';
import * as reftindakanCrtl from '../controller/reftindakan.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Reftindakan
 *     description: Reftindakan API
 */

/**
 * @swagger
 * /reftindakan/getall:
 *   get:
 *     summary: Get Reftindakan (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Reftindakan]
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
 *           example: TINDAKAN
 *         required: false
 *         description: Filter berdasarkan nama
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, reftindakanCrtl.getall);

/**
 * @swagger
 * /reftindakan/insert:
 *   post:
 *     summary: Create new Reftindakan
 *     security:
 *       - cookieAuth: []
 *     tags: [Reftindakan]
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
 *                 example: TINDAKAN BEDAH
 *                 description: Nama tindakan (wajib)
 *               id_jenis:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis tindakan
 *               hbeli:
 *                 type: number
 *                 example: 50000
 *                 description: Harga beli
 *               hjual:
 *                 type: number
 *                 example: 75000
 *                 description: Harga jual
 *               create_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang membuat
 *               update_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang mengupdate
 *               sts_ctk_krtu:
 *                 type: integer
 *                 example: 0
 *                 description: Status cetak kartu (0/1)
 *               IsEdit:
 *                 type: integer
 *                 example: 0
 *                 description: Status edit (0/1)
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
router.post('/insert', validateToken, reftindakanCrtl.create);

/**
 * @swagger
 * /reftindakan/update/{id}:
 *   put:
 *     summary: Update Reftindakan by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Reftindakan]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Reftindakan
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nama:
 *                 type: string
 *                 example: TINDAKAN BEDAH UPDATE
 *                 description: Nama tindakan
 *               id_jenis:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis tindakan
 *               hbeli:
 *                 type: number
 *                 example: 55000
 *                 description: Harga beli
 *               hjual:
 *                 type: number
 *                 example: 80000
 *                 description: Harga jual
 *               update_user:
 *                 type: string
 *                 example: admin_update
 *                 description: User yang mengupdate
 *               sts_ctk_krtu:
 *                 type: integer
 *                 example: 1
 *                 description: Status cetak kartu (0/1)
 *               IsEdit:
 *                 type: integer
 *                 example: 1
 *                 description: Status edit (0/1)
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
router.put('/update/:id', validateToken, reftindakanCrtl.update);

/**
 * @swagger
 * /reftindakan/delete/{id}:
 *   delete:
 *     summary: Delete Reftindakan by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Reftindakan]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Reftindakan
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, reftindakanCrtl.remove);

export default router;
