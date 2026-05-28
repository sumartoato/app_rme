//controller/refpasien.js
import * as refpasienRepo from '../repositories/refpasien.js';
import { generateRMAuth } from '../helpers/common.js';

export async function getall(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const search = req.query.search || "";

        const result = await refpasienRepo.getll(page, limit, search);

        return res.status(200).json({
            message: "success",
            ...result
        });

    } catch (err) {
        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}

export async function create(req, res) {
    try {
        const data = req.body;
        const username = req.username || req.user?.username || null;

        // Auto-generate no_rm based on cabang (branch)
        if (!data.no_rm) {
            const branch = data.cabang || null;
            if (!branch) {
                return res.status(400).json({
                    message: "cabang (branch) wajib diisi untuk generate nomor RM"
                });
            }

            const lastRm = await refpasienRepo.getLastRM(branch);
            data.no_rm = generateRMAuth(branch, lastRm);
        }

        // set create_user & update_user from authenticated user
        data.create_user = username;
        data.update_user = username;

        const result = await refpasienRepo.insert(data);

        return res.status(201).json({
            message: "success",
            data: {
                id: result.insertId,
                no_rm: data.no_rm,
                affectedRows: result.affectedRows
            }
        });

    } catch (err) {
        console.error("Controller create refpasien error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}

export async function generateRM(req, res) {
    try {
        const { branch } = req.params;

        if (!branch) {
            return res.status(400).json({
                message: "Parameter branch wajib diisi"
            });
        }

        const lastRm = await refpasienRepo.getLastRM(branch);
        const newRm = generateRMAuth(branch, lastRm);

        return res.status(200).json({
            message: "success",
            data: {
                no_rm: newRm,
                branch
            }
        });

    } catch (err) {
        console.error("Controller generateRM error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}

export async function update(req, res) {
    try {
        const { id } = req.params;
        const data = req.body;
        const username = req.username || req.user?.username || null;

        // set update_user from authenticated user
        data.update_user = username;

        const result = await refpasienRepo.update(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "data tidak ditemukan"
            });
        }

        return res.status(200).json({
            message: "success",
            data: {
                id: parseInt(id),
                affectedRows: result.affectedRows
            }
        });

    } catch (err) {
        console.error("Controller update refpasien error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}

export async function remove(req, res) {
    try {
        const { id } = req.params;

        const result = await refpasienRepo.remove(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "data tidak ditemukan"
            });
        }

        return res.status(200).json({
            message: "success",
            data: {
                id: parseInt(id),
                affectedRows: result.affectedRows
            }
        });

    } catch (err) {
        console.error("Controller delete refpasien error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}
