//controller/distributor_obat.js
import * as distributor_obatRepo from '../repositories/distributor_obat.js';

export async function getall(req, res) {
    try {
        //const { id } = req.query;
        //console.log('id',id);
        
        const result = await distributor_obatRepo.getll();

        return res.status(200).json({
            message: "success",
            data: result
        });

    } catch (err) {
        console.error("Controller getuser error:", err);

        return res.status(err.statusCode || 500).json({
            message: err.clientMessage || "internal server error"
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
