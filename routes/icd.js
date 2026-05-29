//routes/icd.js
import express from 'express';
import * as icdCrtl from '../controller/icd.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: ICD
 *     description: ICD API
 */

/**
 * @swagger
 * /icd/getall:
 *   get:
 *     summary: Get ICD (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [ICD]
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
 *           example: A00
 *         required: false
 *         description: Filter berdasarkan kode_icd atau nama
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, icdCrtl.getall);

/**
 * @swagger
 * /icd/insert:
 *   post:
 *     summary: Create new ICD
 *     security:
 *       - cookieAuth: []
 *     tags: [ICD]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - kode_icd
 *               - nama
 *               - id_jenis_icd
 *             properties:
 *               kode_icd:
 *                 type: string
 *                 example: A00
 *                 description: Kode ICD (wajib)
 *               nama:
 *                 type: string
 *                 example: KOLERA
 *                 description: Nama / deskripsi ICD (wajib)
 *               id_jenis_icd:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis ICD (wajib)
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
router.post('/insert', validateToken, icdCrtl.create);

/**
 * @swagger
 * /icd/update/{id}:
 *   put:
 *     summary: Update ICD by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [ICD]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID ICD
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               kode_icd:
 *                 type: string
 *                 example: A01
 *                 description: Kode ICD
 *               nama:
 *                 type: string
 *                 example: DEMAM TIFOID
 *                 description: Nama / deskripsi ICD
 *               id_jenis_icd:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis ICD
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
router.put('/update/:id', validateToken, icdCrtl.update);

/**
 * @swagger
 * /icd/delete/{id}:
 *   delete:
 *     summary: Delete ICD by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [ICD]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID ICD
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, icdCrtl.remove);

export default router;
