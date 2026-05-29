//controller/refjamkes.js
import * as refjamkesRepo from '../repositories/refjamkes.js';

export async function getall(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const search = req.query.search || "";

        const result = await refjamkesRepo.getll(page, limit, search);

        return res.status(200).json({
            message: "success",
            ...result
        });

    } catch (err) {
        console.error("Controller getall refjamkes error:", err.message, err.stack?.substring(0,500));
        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
        });
    }
}

export async function create(req, res) {
    try {
        const data = req.body;
        const username = req.username || req.user?.username || null;

        // set create_user & update_user from authenticated user
        data.create_user = username;
        data.update_user = username;

        const result = await refjamkesRepo.insert(data);

        return res.status(201).json({
            message: "success",
            data: {
                id: result.insertId,
                affectedRows: result.affectedRows
            }
        });

    } catch (err) {
        console.error("Controller create refjamkes error:", err.message, err.stack?.substring(0,500));

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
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

        const result = await refjamkesRepo.update(id, data);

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
        console.error("Controller update refjamkes error:", err.message, err.stack?.substring(0,500));

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
        });
    }
}

export async function remove(req, res) {
    try {
        const { id } = req.params;

        const result = await refjamkesRepo.remove(id);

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
        console.error("Controller delete refjamkes error:", err.message, err.stack?.substring(0,500));

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
        });
    }
}
