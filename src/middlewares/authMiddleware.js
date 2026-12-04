const jwt = require('jsonwebtoken');
const secret = () => process.env.JWT_SECRET || 'dev-only-change-this-secret';
function decode(req){const h=req.headers.authorization||'';if(!h.startsWith('Bearer '))return null;try{return jwt.verify(h.slice(7),secret());}catch{return null;}}
function verificarToken(req,res,next){const user=decode(req);if(!user)return res.status(401).json({message:'Sesión no válida o expirada.'});req.user=user;next();}
function opcionalToken(req,res,next){req.user=decode(req);next();}
function soloAdmin(req,res,next){if(req.user?.rol!=='admin')return res.status(403).json({message:'Acceso exclusivo para administradores.'});next();}
function soloPersonal(req,res,next){if(!['admin','empleado'].includes(req.user?.rol))return res.status(403).json({message:'Acceso exclusivo para personal autorizado.'});next();}
module.exports={verificarToken,opcionalToken,soloAdmin,soloPersonal};
