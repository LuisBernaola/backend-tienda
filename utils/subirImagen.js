const cloudinary = require("../config/cloudinary");

function subirImagen(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "carrito-compras/productos",
        resource_type: "image",
      },
      (error, resultado) => {
        if (error) {
          return reject(error);
        }
        resolve(resultado);
      }
    );
    stream.end(buffer);
  });
}

module.exports = subirImagen;