//routes/index.js
import path from 'path';
import express from 'express';
// import testRoute from './test.js';
import genderRoute from './gender.js';
import agamaRoute from './agama.js';
import branchRoute from './branch.js';
import goldarahRoute from './goldarah.js';
const router = express.Router();

router.get("/", (req, res) => {
    return res.json({ msg: 'Home', data: 'cbs-api-data' });
});

// router.use('/test', testRoute);
router.use('/gender', genderRoute);
router.use('/agama', agamaRoute);
router.use('/branch', branchRoute);
router.use('/goldarah', goldarahRoute);


export default router;