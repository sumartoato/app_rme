//routes/refobat.js
import express from 'express';
import * as refobatCrtl from '../controller/refobat.js';
//import { validateTokenFromCookie } from "../helpers/user-login.js";
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refobat
 *     description: Refobat API
 */

/**
 * @swagger
 * /refobat/getall:
 *   get:
 *     summary: Get Refobat (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refobat]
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
 *           example: ACESSORIES
 *         required: false
 *         description: Filter berdasarkan nama atau komposisi
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refobatCrtl.getall);

/**
 * @swagger
 * /refobat/insert:
 *   post:
 *     summary: Create new Refobat
 *     security:
 *       - cookieAuth: []
 *     tags: [Refobat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *               - kena_pajak
 *             properties:
 *               nama:
 *                 type: string
 *                 example: Paracetamol 500mg
 *                 description: Nama obat (wajib)
 *               isi:
 *                 type: string
 *                 example: 500mg
 *                 description: Isi/kekuatan obat
 *               id_jenis:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis obat
 *               id_logo:
 *                 type: integer
 *                 example: 1
 *                 description: ID logo
 *               id_prod:
 *                 type: integer
 *                 example: 1
 *                 description: ID produsen
 *               sat_beli:
 *                 type: integer
 *                 example: 1
 *                 description: ID satuan beli
 *               sat_jual:
 *                 type: integer
 *                 example: 2
 *                 description: ID satuan jual
 *               qjb:
 *                 type: number
 *                 example: 10
 *                 description: Quantity jual per beli
 *               hbeli:
 *                 type: number
 *                 example: 5000
 *                 description: Harga beli
 *               hjual:
 *                 type: number
 *                 example: 7500
 *                 description: Harga jual
 *               hp:
 *                 type: number
 *                 example: 6500
 *                 description: Harga pokok
 *               non_aktif:
 *                 type: integer
 *                 example: 0
 *                 description: Status non aktif (0/1)
 *               create_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang membuat
 *               update_user:
 *                 type: string
 *                 example: admin
 *                 description: User yang mengupdate
 *               id_moving:
 *                 type: integer
 *                 example: 1
 *                 description: ID moving average
 *               id_distributor:
 *                 type: integer
 *                 example: 1
 *                 description: ID distributor
 *               id_principal:
 *                 type: integer
 *                 example: 1
 *                 description: ID principal
 *               id_golongan_obat:
 *                 type: integer
 *                 example: 1
 *                 description: ID golongan obat
 *               komposisi:
 *                 type: string
 *                 example: Paracetamol
 *                 description: Komposisi obat
 *               id_moving_po:
 *                 type: integer
 *                 example: 1
 *                 description: ID moving PO
 *               kena_pajak:
 *                 type: integer
 *                 example: 0
 *                 description: Kena pajak (0/1, wajib)
 *               isi_per_box:
 *                 type: string
 *                 example: 100
 *                 description: Isi per box
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
//router.post('/insert', refobatCrtl.create);
router.post('/insert', validateToken, refobatCrtl.create);

/**
 * @swagger
 * /refobat/update/{id}:
 *   put:
 *     summary: Update Refobat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refobat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nama:
 *                 type: string
 *                 example: Paracetamol 500mg Updated
 *               isi:
 *                 type: string
 *                 example: 500mg
 *               id_jenis:
 *                 type: integer
 *                 example: 1
 *               id_logo:
 *                 type: integer
 *                 example: 1
 *               id_prod:
 *                 type: integer
 *                 example: 1
 *               sat_beli:
 *                 type: integer
 *                 example: 1
 *               sat_jual:
 *                 type: integer
 *                 example: 2
 *               qjb:
 *                 type: number
 *                 example: 10
 *               hbeli:
 *                 type: number
 *                 example: 5500
 *               hjual:
 *                 type: number
 *                 example: 8000
 *               hp:
 *                 type: number
 *                 example: 7000
 *               non_aktif:
 *                 type: integer
 *                 example: 0
 *               update_user:
 *                 type: string
 *                 example: admin_update
 *               id_moving:
 *                 type: integer
 *                 example: 1
 *               id_distributor:
 *                 type: integer
 *                 example: 1
 *               id_principal:
 *                 type: integer
 *                 example: 1
 *               id_golongan_obat:
 *                 type: integer
 *                 example: 1
 *               komposisi:
 *                 type: string
 *                 example: Paracetamol
 *               id_moving_po:
 *                 type: integer
 *                 example: 1
 *               kena_pajak:
 *                 type: integer
 *                 example: 0
 *               isi_per_box:
 *                 type: string
 *                 example: 100
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refobatCrtl.update);

/**
 * @swagger
 * /refobat/delete/{id}:
 *   delete:
 *     summary: Delete Refobat by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refobat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refobat
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refobatCrtl.remove);

export default router;
