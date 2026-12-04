// Crea o actualiza una cuenta interna. Solo ejecutar desde backend-tienda.
// Uso: node scripts/crear-usuario-interno.js "Nombre" correo contraseña admin|empleado
require('dotenv').config();
const bcrypt=require('bcryptjs');
const db=require('../src/config/database');
(async()=>{
 const [,,nombre,correo,contrasena,rol]=process.argv;
 if(!nombre||!correo||!contrasena||!['admin','empleado'].includes(rol)){
  console.error('Uso: node scripts/crear-usuario-interno.js "Nombre" correo contraseña admin|empleado');process.exit(1);
 }
 if(contrasena.length<8){console.error('La contraseña debe tener al menos 8 caracteres.');process.exit(1);}
 try{
  const hash=await bcrypt.hash(contrasena,10);
  await db.query(`INSERT INTO usuarios(nombre,correo,password_hash,rol,beneficio_activo)
   VALUES(?,?,?,?,FALSE)
   ON DUPLICATE KEY UPDATE nombre=VALUES(nombre),password_hash=VALUES(password_hash),rol=VALUES(rol),beneficio_activo=FALSE`,
   [nombre.trim(),correo.trim().toLowerCase(),hash,rol]);
  console.log(`Cuenta ${rol} creada/actualizada: ${correo.trim().toLowerCase()}`);
 }catch(e){console.error('No se pudo crear la cuenta:',e.message);process.exitCode=1;}
 finally{await db.end();}
})();
