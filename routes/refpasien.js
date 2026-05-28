//routes/refpasien.js
import express from 'express';
import * as refpasienCrtl from '../controller/refpasien.js';
import { validateToken } from '../helpers/user-login.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Refpasien
 *     description: Refpasien API
 */

/**
 * @swagger
 * /refpasien/getall:
 *   get:
 *     summary: Get Refpasien (Pagination + Search)
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpasien]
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
 *         description: Filter berdasarkan nama, no_rm, atau NIK
 *     responses:
 *       200:
 *         description: Success
 *       401:
 *         description: Unauthorized
 */
router.get('/getall', validateToken, refpasienCrtl.getall);

/**
 * @swagger
 * /refpasien/insert:
 *   post:
 *     summary: Create new Refpasien
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpasien]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nama
 *               - cabang
 *             properties:
 *               no_rm:
 *                 type: string
 *                 example: 01-01-01
 *                 description: Nomor Rekam Medis (auto-generated berdasarkan cabang, tidak perlu dikirim)
 *               nama:
 *                 type: string
 *                 example: BUDI SANTOSO
 *                 description: Nama pasien (wajib)
 *               tmpt_lahir:
 *                 type: string
 *                 example: JAKARTA
 *                 description: Tempat lahir
 *               tgl_lahir:
 *                 type: string
 *                 format: date-time
 *                 example: 1990-01-15
 *                 description: Tanggal lahir
 *               alamat:
 *                 type: string
 *                 example: Jl. Merdeka No. 10
 *                 description: Alamat
 *               id_kel:
 *                 type: integer
 *                 example: 1
 *                 description: ID kelurahan
 *               telp:
 *                 type: string
 *                 example: 021-12345678
 *                 description: Nomor telepon
 *               hp:
 *                 type: string
 *                 example: 08123456789
 *                 description: Nomor HP
 *               id_gender:
 *                 type: integer
 *                 example: 1
 *                 description: ID gender
 *               id_goldarah:
 *                 type: integer
 *                 example: 1
 *                 description: ID golongan darah
 *               id_agama:
 *                 type: integer
 *                 example: 1
 *                 description: ID agama
 *               id_status_kwn:
 *                 type: integer
 *                 example: 1
 *                 description: ID status kawin
 *               tgl_kun:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-01-01
 *                 description: Tanggal kunjungan
 *               penanggung:
 *                 type: string
 *                 example: PT ASURANSI
 *                 description: Penanggung
 *               id_jamkes:
 *                 type: integer
 *                 example: 1
 *                 description: ID jamkes
 *               no_jamkes:
 *                 type: string
 *                 example: 1234567890
 *                 description: Nomor jamkes
 *               cabang:
 *                 type: string
 *                 example: MED
 *                 description: Cabang (wajib, digunakan untuk generate no_rm)
 *               NIK:
 *                 type: string
 *                 example: 3171234567890001
 *                 description: Nomor Induk Kependudukan
 *               Alergi:
 *                 type: string
 *                 example: Paracetamol
 *                 description: Alergi pasien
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
 *               rt:
 *                 type: string
 *                 example: 001
 *                 description: RT
 *               rw:
 *                 type: string
 *                 example: 002
 *                 description: RW
 *     responses:
 *       201:
 *         description: Data berhasil dibuat
 *       400:
 *         description: Bad Request
 *       401:
 *         description: Unauthorized
 */
router.post('/insert', validateToken, refpasienCrtl.create);

/**
 * @swagger
 * /refpasien/update/{id}:
 *   put:
 *     summary: Update Refpasien by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpasien]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refpasien
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               no_rm:
 *                 type: string
 *                 example: RM001
 *                 description: Nomor Rekam Medis
 *               nama:
 *                 type: string
 *                 example: BUDI SANTOSO UPDATE
 *                 description: Nama pasien
 *               tmpt_lahir:
 *                 type: string
 *                 example: BANDUNG
 *                 description: Tempat lahir
 *               tgl_lahir:
 *                 type: string
 *                 format: date-time
 *                 example: 1990-01-15
 *                 description: Tanggal lahir
 *               alamat:
 *                 type: string
 *                 example: Jl. Merdeka No. 20
 *                 description: Alamat
 *               id_kel:
 *                 type: integer
 *                 example: 2
 *                 description: ID kelurahan
 *               telp:
 *                 type: string
 *                 example: 021-87654321
 *                 description: Nomor telepon
 *               hp:
 *                 type: string
 *                 example: 08198765432
 *                 description: Nomor HP
 *               id_gender:
 *                 type: integer
 *                 example: 2
 *                 description: ID gender
 *               id_goldarah:
 *                 type: integer
 *                 example: 2
 *                 description: ID golongan darah
 *               id_agama:
 *                 type: integer
 *                 example: 2
 *                 description: ID agama
 *               id_status_kwn:
 *                 type: integer
 *                 example: 2
 *                 description: ID status kawin
 *               tgl_kun:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-06-01
 *                 description: Tanggal kunjungan
 *               penanggung:
 *                 type: string
 *                 example: PT ASURANSI BARU
 *                 description: Penanggung
 *               id_jamkes:
 *                 type: integer
 *                 example: 2
 *                 description: ID jamkes
 *               no_jamkes:
 *                 type: string
 *                 example: 0987654321
 *                 description: Nomor jamkes
 *               cabang:
 *                 type: string
 *                 example: 02
 *                 description: Cabang
 *               NIK:
 *                 type: string
 *                 example: 3171234567890002
 *                 description: Nomor Induk Kependudukan
 *               Alergi:
 *                 type: string
 *                 example: Antibiotik
 *                 description: Alergi pasien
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
 *               rt:
 *                 type: string
 *                 example: 003
 *                 description: RT
 *               rw:
 *                 type: string
 *                 example: 004
 *                 description: RW
 *     responses:
 *       200:
 *         description: Data berhasil diupdate
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.put('/update/:id', validateToken, refpasienCrtl.update);

/**
 * @swagger
 * /refpasien/delete/{id}:
 *   delete:
 *     summary: Delete Refpasien by ID
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpasien]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: ID Refpasien
 *     responses:
 *       200:
 *         description: Data berhasil dihapus
 *       404:
 *         description: Data tidak ditemukan
 *       401:
 *         description: Unauthorized
 */
router.delete('/delete/:id', validateToken, refpasienCrtl.remove);

/**
 * @swagger
 * /refpasien/generate-rm/{branch}:
 *   get:
 *     summary: Generate nomor RM baru untuk suatu cabang
 *     security:
 *       - cookieAuth: []
 *     tags: [Refpasien]
 *     parameters:
 *       - in: path
 *         name: branch
 *         required: true
 *         schema:
 *           type: string
 *           example: MED
 *         description: Kode cabang (e.g., MED, MIT)
 *     responses:
 *       200:
 *         description: Success - menampilkan no_rm yang digenerate
 *       400:
 *         description: Bad Request - branch tidak diisi
 *       401:
 *         description: Unauthorized
 */
router.get('/generate-rm/:branch', validateToken, refpasienCrtl.generateRM);

export default router;
