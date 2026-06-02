//routes/refprincipalobat.js
import express from 'express';
import * as refprincipalobatCrtl from '../controller/refprincipalobat.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refprincipalobat
 *     description: Ref Principal Obat API
 */

/**
 * @swagger
 * /refprincipalobat/getall:
 *   get:
 *     summary: Get Ref Principal Obat (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refprincipalobat]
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
 *           example: PT BAYER
 *         required: false
 *         description: Filter berdasarkan nama principal
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refprincipalobatCrtl.getall);

/**
 * @swagger
 * /refprincipalobat/getalls:
 *   get:
 *     summary: Get All Ref Principal Obat (No Pagination)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refprincipalobat]
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getalls', validateToken, refprincipalobatCrtl.getalls);

/**
 * @swagger
 * /refprincipalobat/insert:
 *   post:
 *     summary: Create new Ref Principal Obat
 *     security:
 *       - cookieAuth: []
 *     tags: [Refprincipalobat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Principal
 *             properties:
 *               Principal:
 *                 type: string
 *                 example: PT BAYER INDONESIA
 *                 description: Nama principal (wajib)
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, refprincipalobatCrtl.create);

/**
 * @swagger
 * /refprincipalobat/update/{id}:
 *   put:
 *     summary: Update Ref Principal Obat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refprincipalobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Principal Obat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Principal:
 *                 type: string
 *                 example: PT BAYER INDONESIA (UPDATED)
 *                 description: Nama principal
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refprincipalobatCrtl.update);

/**
 * @swagger
 * /refprincipalobat/delete/{id}:
 *   delete:
 *     summary: Delete Ref Principal Obat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refprincipalobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Ref Principal Obat
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refprincipalobatCrtl.remove);

export default router;
