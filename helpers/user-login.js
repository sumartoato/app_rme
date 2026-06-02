//helpers/user-login.js
import jwt from 'jsonwebtoken';

export function validateToken_Old1(req, res, next) {
  const bearer = req.headers.authorization;
  const token = req.cookies?.token || (bearer && bearer.startsWith('Bearer ') ? bearer.split(' ')[1] : null);

//   console.log("AUTH HEADER:", req.headers.authorization);
//   console.log("COOKIE TOKEN:", req.cookies?.token);
//   console.log("FINAL TOKEN:", token);
// req.body       // data dari POST/PUT (JSON, form)
// req.query      // query string ?id=1
// req.params     // parameter URL /user/:id
// req.headers    // header (Authorization, Content-Type, dll)
// req.cookies    // cookie (kalau pakai cookie-parser)
// req.user       // hasil decode JWT (dari middleware kamu)
// req.userId     // shortcut dari JWT
    //console.log('bearer',bearer);
    //console.log('token',token);

  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = payload;
    req.userId = payload.userId;       // ✅ ini yang kamu mau
    req.username = payload.username;   // (opsional)
    req.companyId = payload.companyId; // (opsional)
    //req.user = jwt.verify(token, process.env.JWT_SECRET);
    //req.username = payload.username; 
    //console.log('req.user',req.user);
    next();
  } catch {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}

export function validateToken_Old(req, res, next) {
    try {
        const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ message: 'Token invalid' });
    }
}

export function validateToken(req, res, next) {
  try {
    const ISDEV = process.env.ISDEV || "1";
    const DEVTOKEN = process.env.DEVTOKEN || "";

    //console.log('ISDEV',ISDEV);
    
    const cookieName = process.env.COOKIE_NAME || "saasrme";
    // ini versi bisa paka token Bearer atau ambil dari Cookies
    const bearer = req.headers.authorization;
    let token =  req.cookies?.[cookieName] || (bearer?.startsWith("Bearer ")
    ? bearer.split(" ")[1]
    : null);
    //const token =req.cookies?.cookieName ||(bearer?.startsWith("Bearer ") ? bearer.split(" ")[1] : null);
    //const token = (bearer?.startsWith("Bearer ") ? bearer.split(" ")[1] : null);
    //console.log('req.cookies',req.cookies);
    //const token1 =req.cookies?.saasrme
    //console.log('token',token);

    // if (ISDEV==1){
    //   token=DEVTOKEN
    //   console.log('dev token',token);
    // }
    
    //console.log('cbsitdiautho',token1);
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    req.user = payload;
    req.userId = payload.userId;
    req.companyId = payload.companyId;
    req.permissions = payload.permissions;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
}
