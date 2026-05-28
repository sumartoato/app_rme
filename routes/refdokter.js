//routes/refdokter.js
import express from 'express';
import * as refdokterCrtl from '../controller/refdokter.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refdokter
 *     description: Refdokter API
 */

/**
 * @swagger
 * /refdokter/getall:
 *   get:
 *     summary: Get Refdokter (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdokter]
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
 *           example: BUDI
 *         required: false
 *         description: Filter berdasarkan nama, spesialis, atau NIK
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refdokterCrtl.getall);

/**
 * @swagger
 * /refdokter/insert:
 *   post:
 *     summary: Create new Refdokter
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdokter]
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
 *                 example: dr. BUDI SANTOSO
 *                 description: Nama dokter (wajib)
 *               id_jenisdok:
 *                 type: integer
 *                 example: 1
 *                 description: ID jenis dokter
 *               tgl_masuk:
 *                 type: string
 *                 format: date-time
 *                 example: 2020-01-01
 *                 description: Tanggal masuk
 *               tmpt_lahir:
 *                 type: string
 *                 example: JAKARTA
 *                 description: Tempat lahir
 *               tgl_lahir:
 *                 type: string
 *                 format: date-time
 *                 example: 1980-05-15
 *                 description: Tanggal lahir
 *               alamat:
 *                 type: string
 *                 example: Jl. Kesehatan No. 10
 *                 description: Alamat
 *               telp:
 *                 type: string
 *                 example: 021-12345678
 *                 description: Nomor telepon
 *               hp:
 *                 type: string
 *                 example: 08123456789
 *                 description: Nomor HP
 *               pendidikan:
 *                 type: string
 *                 example: SPESIALIS
 *                 description: Pendidikan terakhir
 *               spesialis:
 *                 type: string
 *                 example: PENYAKIT DALAM
 *                 description: Spesialisasi
 *               id_gender:
 *                 type: integer
 *                 example: 1
 *                 description: ID gender
 *               id_agama:
 *                 type: integer
 *                 example: 1
 *                 description: ID agama
 *               id_goldarah:
 *                 type: integer
 *                 example: 1
 *                 description: ID golongan darah
 *               id_statuskwn:
 *                 type: integer
 *                 example: 1
 *                 description: ID status kawin
 *               id_internal:
 *                 type: integer
 *                 example: 100
 *                 description: ID internal
 *               Cabang:
 *                 type: string
 *                 example: MED
 *                 description: Cabang
 *               OldID:
 *                 type: integer
 *                 example: 5
 *                 description: Old ID
 *               status:
 *                 type: integer
 *                 example: 1
 *                 description: Status (0/1)
 *               NIK:
 *                 type: string
 *                 example: 3171234567890001
 *                 description: Nomor Induk Kependudukan
 *               IHS_ID:
 *                 type: string
 *                 example: IHS001
 *                 description: IHS ID
 *               IHS_Name:
 *                 type: string
 *                 example: Nama IHS
 *                 description: IHS Name
 *               IHS_Status:
 *                 type: string
 *                 example: Active
 *                 description: IHS Status
 *               NoteSatuSehat:
 *                 type: string
 *                 example: Y
 *                 description: Catatan Satu Sehat
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, refdokterCrtl.create);

/**
 * @swagger
 * /refdokter/update/{id}:
 *   put:
 *     summary: Update Refdokter by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdokter]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refdokter
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nama:
 *                 type: string
 *                 example: dr. BUDI SANTOSO UPDATE
 *                 description: Nama dokter
 *               id_jenisdok:
 *                 type: integer
 *                 example: 2
 *                 description: ID jenis dokter
 *               tgl_masuk:
 *                 type: string
 *                 format: date-time
 *                 example: 2021-06-01
 *                 description: Tanggal masuk
 *               tmpt_lahir:
 *                 type: string
 *                 example: BANDUNG
 *                 description: Tempat lahir
 *               tgl_lahir:
 *                 type: string
 *                 format: date-time
 *                 example: 1980-05-15
 *                 description: Tanggal lahir
 *               alamat:
 *                 type: string
 *                 example: Jl. Kesehatan No. 20
 *                 description: Alamat
 *               telp:
 *                 type: string
 *                 example: 021-87654321
 *                 description: Nomor telepon
 *               hp:
 *                 type: string
 *                 example: 08198765432
 *                 description: Nomor HP
 *               pendidikan:
 *                 type: string
 *                 example: KONSULTAN
 *                 description: Pendidikan terakhir
 *               spesialis:
 *                 type: string
 *                 example: JANTUNG
 *                 description: Spesialisasi
 *               id_gender:
 *                 type: integer
 *                 example: 2
 *                 description: ID gender
 *               id_agama:
 *                 type: integer
 *                 example: 2
 *                 description: ID agama
 *               id_goldarah:
 *                 type: integer
 *                 example: 2
 *                 description: ID golongan darah
 *               id_statuskwn:
 *                 type: integer
 *                 example: 2
 *                 description: ID status kawin
 *               id_internal:
 *                 type: integer
 *                 example: 200
 *                 description: ID internal
 *               Cabang:
 *                 type: string
 *                 example: MIT
 *                 description: Cabang
 *               OldID:
 *                 type: integer
 *                 example: 10
 *                 description: Old ID
 *               status:
 *                 type: integer
 *                 example: 1
 *                 description: Status (0/1)
 *               NIK:
 *                 type: string
 *                 example: 3171234567890002
 *                 description: Nomor Induk Kependudukan
 *               IHS_ID:
 *                 type: string
 *                 example: IHS002
 *                 description: IHS ID
 *               IHS_Name:
 *                 type: string
 *                 example: Nama IHS Update
 *                 description: IHS Name
 *               IHS_Status:
 *                 type: string
 *                 example: Inactive
 *                 description: IHS Status
 *               NoteSatuSehat:
 *                 type: string
 *                 example: N
 *                 description: Catatan Satu Sehat
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refdokterCrtl.update);

/**
 * @swagger
 * /refdokter/delete/{id}:
 *   delete:
 *     summary: Delete Refdokter by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refdokter]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refdokter
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refdokterCrtl.remove);

export default router;
