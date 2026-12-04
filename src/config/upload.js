const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const dir = path.join(__dirname,'../../uploads');
fs.mkdirSync(dir,{recursive:true});
const storage = multer.diskStorage({destination:(req,file,cb)=>cb(null,dir),filename:(req,file,cb)=>cb(null,`${Date.now()}-${crypto.randomBytes(8).toString('hex')}${path.extname(file.originalname).toLowerCase()}`)});
const fileFilter = (req,file,cb)=>['image/jpeg','image/png','image/webp'].includes(file.mimetype)?cb(null,true):cb(new Error('Formato no permitido. Usa JPG, PNG o WEBP.'));
module.exports = multer({storage,fileFilter,limits:{fileSize:5*1024*1024}});
