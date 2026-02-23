//routes/index.js
import path from 'path';
import express from 'express';
// import testRoute from './test.js';
import genderRoute from './gender.js';
import agamaRoute from './agama.js';
import branchRoute from './branch.js';
import goldarahRoute from './goldarah.js';
import jenis_rawatRoute from './jenis_rawat.js';
import jenis_obatRoute from './jenis_obat.js';
import golongan_obatRoute from './golongan_obat.js';

const router = express.Router();

router.get("/", (req, res) => {
    return res.json({ msg: 'Home', data: 'cbs-api-data' });
});

// router.use('/test', testRoute);
router.use('/gender', genderRoute);
router.use('/agama', agamaRoute);
router.use('/branch', branchRoute);
router.use('/goldarah', goldarahRoute);
router.use('/jenis_rawat', jenis_rawatRoute);
router.use('/jenis_obat', jenis_obatRoute);
router.use('/golongan_obat', golongan_obatRoute);



export default router;