//controller/refobat.js
import * as refobatRepo from '../repositories/refobat.js';

export async function getall(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const search = req.query.search || "";

        const result = await refobatRepo.getll(page, limit, search);

        return res.status(200).json({
            message: "success",
            ...result
        });

    } catch (err) {
        console.error("Controller getall refobat error:", err.message, err.stack?.substring(0,500));
        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
        });
    }
}

export async function create(req, res) {
    try {
        const data = req.body;
        const result = await refobatRepo.insert(data);

        return res.status(201).json({
            message: "success",
            data: {
                id: result.insertId,
                affectedRows: result.affectedRows
            }
        });

    } catch (err) {
        console.error("Controller create refobat error:", err.message, err.stack?.substring(0,500));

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
        const result = await refobatRepo.update(id, data);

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
        console.error("Controller update refobat error:", err.message, err.stack?.substring(0,500));

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
        });
    }
}

export async function remove(req, res) {
    try {
        const { id } = req.params;
        const result = await refobatRepo.remove(id);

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
        console.error("Controller delete refobat error:", err.message, err.stack?.substring(0,500));

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error",
            detail: err.message
        });
    }
}

/*
const req = {
  query: { id: '1' }
};

const res = {
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(payload) {
    console.log("STATUS:", this.statusCode);
    console.log("RESPONSE:", payload);
    return payload;
  }
};


(async () => {
  try {
    await getall(req, res);
  } catch (err) {
    console.error("❌ ERROR DI LUAR CONTROLLER:", err);
  }
})();
*/
