//routes/refdistributorobat.js
import express from 'express';
import * as refdistributorobatCrtl from '../controller/refdistributorobat.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refdistributorobat
 *     description: Ref Distributor Obat API
 */

/**
 * @swagger
 * /refdistributorobat/getall:
 *   get:
 *     summary: Get Ref Distributor Obat (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdistributorobat]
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
 *           example: PT MAJU
 *         required: false
 *         description: Filter berdasarkan nama distributor
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refdistributorobatCrtl.getall);

/**
 * @swagger
 * /refdistributorobat/insert:
 *   post:
 *     summary: Create new Ref Distributor Obat
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdistributorobat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Distributor
 *             properties:
 *               Distributor:
 *                 type: string
 *                 example: PT MAJU SEHAT
 *                 description: Nama distributor (wajib)
 *               alamat:
 *                 type: string
 *                 example: Jl. Merdeka No. 123
 *                 description: Alamat distributor
 *               telp:
 *                 type: string
 *                 example: "021-12345678"
 *                 description: Nomor telepon
 *               fax:
 *                 type: string
 *                 example: "021-87654321"
 *                 description: Nomor fax
 *               cp:
 *                 type: string
 *                 example: Budi Santoso
 *                 description: Nama contact person
 *               telp_cp:
 *                 type: string
 *                 example: "08123456789"
 *                 description: Nomor telepon contact person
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
router.post('/insert', validateToken, refdistributorobatCrtl.create);

/**
 * @swagger
 * /refdistributorobat/update/{id}:
 *   put:
 *     summary: Update Ref Distributor Obat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdistributorobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Distributor Obat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Distributor:
 *                 type: string
 *                 example: PT MAJU SEHAT ABADI
 *                 description: Nama distributor
 *               alamat:
 *                 type: string
 *                 example: Jl. Merdeka No. 456
 *                 description: Alamat distributor
 *               telp:
 *                 type: string
 *                 example: "021-12345678"
 *                 description: Nomor telepon
 *               fax:
 *                 type: string
 *                 example: "021-87654321"
 *                 description: Nomor fax
 *               cp:
 *                 type: string
 *                 example: Andi Pratama
 *                 description: Nama contact person
 *               telp_cp:
 *                 type: string
 *                 example: "08123456789"
 *                 description: Nomor telepon contact person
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
router.put('/update/:id', validateToken, refdistributorobatCrtl.update);

/**
 * @swagger
 * /refdistributorobat/delete/{id}:
 *   delete:
 *     summary: Delete Ref Distributor Obat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdistributorobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Distributor Obat
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refdistributorobatCrtl.remove);

export default router;
