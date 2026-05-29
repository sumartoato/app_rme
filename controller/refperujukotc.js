//controller/refperujukotc.js
import * as refperujukotcRepo from '../repositories/refperujukotc.js';

export async function getall(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const search = req.query.search || "";

        const result = await refperujukotcRepo.getll(page, limit, search);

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

        const result = await refperujukotcRepo.insert(data);

        return res.status(201).json({
            message: "success",
            data: {
                id: result.insertId,
                affectedRows: result.affectedRows
            }
        });

    } catch (err) {
        console.error("Controller create refperujukotc error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}

export async function update(req, res) {
    try {
        const { id } = req.params;
        const data = req.body;

        const result = await refperujukotcRepo.update(id, data);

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
        console.error("Controller update refperujukotc error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}

export async function remove(req, res) {
    try {
        const { id } = req.params;

        const result = await refperujukotcRepo.remove(id);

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
        console.error("Controller delete refperujukotc error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}
