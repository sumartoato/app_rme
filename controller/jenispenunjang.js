//controller/jenispenunjang.js
import * as jenispenunjangRepo from '../repositories/jenispenunjang.js';

export async function getall(req, res) {
    try {
        const result = await jenispenunjangRepo.getll();

        return res.status(200).json({
            message: "success",
            data: result
        });

    } catch (err) {
        console.error("Controller getall jenispenunjang error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
        });
    }
}
