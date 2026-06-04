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
import jenis_tindakanRoute from './jenis_tindakan.js';
import satuanRoute from './satuan.js';
import status_kawinRoute from './status_kawin.js';
import distributor_obatRoute from './distributor_obat.js';
import icdRoute from './icd.js';
import jenis_bayarRoute from './jenis_bayar.js';
import refobatRoute from './refobat.js';
import reflogoobatRoute from './reflogoobat.js';
import refsatuanobatRoute from './refsatuanobat.js';
import reftindakanRoute from './reftindakan.js';
import refpenunjangRoute from './refpenunjang.js';
import refpasienRoute from './refpasien.js';
import refdokterRoute from './refdokter.js';
import refjamkesRoute from './refjamkes.js';
import refdistributorobatRoute from './refdistributorobat.js';
import refprincipalobatRoute from './refprincipalobat.js';
import refperujukotcRoute from './refperujukotc.js';
import jenispenunjangRoute from './jenispenunjang.js';
import kodemovingobatRoute from './kodemovingobat.js';
import kodemovingpoRoute from './kodemovingpo.js';

const router = express.Router();

router.get("/", (req, res) => {
    return res.json({ msg: 'Home', data: 'cbs-api-data' });
});

router.use('/gender', genderRoute);
router.use('/agama', agamaRoute);
router.use('/branch', branchRoute);
router.use('/goldarah', goldarahRoute);
router.use('/jenis_rawat', jenis_rawatRoute);
router.use('/jenis_obat', jenis_obatRoute);
router.use('/golongan_obat', golongan_obatRoute);
router.use('/jenis_tindakan', jenis_tindakanRoute);
router.use('/satuan', satuanRoute);
router.use('/status_kawin', status_kawinRoute);
router.use('/distributor_obat', distributor_obatRoute);
router.use('/icd', icdRoute);
router.use('/jenis_bayar', jenis_bayarRoute);
router.use('/refobat', refobatRoute);
router.use('/reflogoobat', reflogoobatRoute);
router.use('/refsatuanobat', refsatuanobatRoute);
router.use('/reftindakan', reftindakanRoute);
router.use('/refpenunjang', refpenunjangRoute);
router.use('/refpasien', refpasienRoute);
router.use('/refdokter', refdokterRoute);
router.use('/refjamkes', refjamkesRoute);
router.use('/refdistributorobat', refdistributorobatRoute);
router.use('/refprincipalobat', refprincipalobatRoute);
router.use('/refperujukotc', refperujukotcRoute);
router.use('/jenispenunjang', jenispenunjangRoute);
router.use('/kodemovingobat', kodemovingobatRoute);
router.use('/kodemovingpo', kodemovingpoRoute);

export default router;