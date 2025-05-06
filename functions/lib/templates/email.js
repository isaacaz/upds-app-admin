"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateEmail = exports.generateNewUserEmailCredentials = exports.generateNewUserEmail = void 0;
const head = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UPDS</title>
    <style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    /* Estilos generales */
    body {
        font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
        margin: 0;
        padding: 0;
        color: #333;
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        font-weight: bold;
        margin: 0;
    }

    p {
        margin: 10px 0;
    }

    a {
        color: #004686;
    }

    /* Encabezado */
    .header {
        background-color: #f7f7f7;
        color: #fff;
        padding: 35px;
        text-align: center;
        border-bottom-left-radius: 10px;
        border-bottom-right-radius: 10px;
    }

    .header img {
        max-width: 100px;
    }

    /* Cuerpo del correo electrónico */
    .body {
        padding: 80px 40px 60px 40px;
    }

    .content {
        max-width: 600px;
        margin: 0 auto;
    }

    .title {
        font-size: 18px;
        margin-bottom: 10px;
    }

    .paragraph {
        font-size: 16px;
        line-height: 1.5;
    }

    .list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .list-item {
        margin-bottom: 10px;
    }

    .button {
        background-color: #004686;
        color: #fff;
        padding: 10px 15px;
        text-align: center;
        text-decoration: none;
        font-size: 16px;
        border-radius: 5px;
    }

    /* Pie de página */
    /*       .footer {
        background-color: #f7f7f7;
        padding: 100px !important;
        text-align: center;
    } */

    .footer p {
        margin: 0;
    }

    .text-center {
        text-align: center;
    }

    .bold {
        font-weight: bold;
    }

    .mt-5 {
        margin-top: 55px;
    }

    .footer {
        background-color: #004686;
        color: #fff;
        padding: 30px;
        text-align: center;

        /*        border-top-left-radius: 10px;
        border-top-right-radius: 10px; */
    }

    .redes-sociales,
    .aplicaciones {
           width: 100%;
            margin: 0 auto;
    }

    .redes-sociales img,
    .aplicaciones img {
        width: 30px;
        height: 30px;
        margin: 0 10px;
        object-fit: contain;
    }

    .redes-sociales img:hover,
    .aplicaciones img:hover {
        opacity: 0.8;
    }

    .footer p {
        margin: 10px 0;
    }

    .ubicacion {
        margin: 20px 0;
    }

    .card {
        border-radius: 20px;
        overflow: hidden;
        margin: 40px;
        max-width: 800px;
        width: 100%;
        background-color: #fff;
        border: 1px solid #ccc;

        margin: 0 auto;
    }



    @media (min-width: 768px) {
        body {
            padding: 50px;
        }
    }
</style>
</head>
<body>
`;
const header = `
<div class="card">
    <div class="header">
        <img src="https://www.upds.edu.bo/wp-content/uploads/2020/10/upds_logo-1-1-1.png" alt="Logo UPDS">
    </div>
    <div class="body">
        <div class="content">
`;
const footer = `
</div>
</div> 
<p style="font-size: 12px; text-align: center; padding: 5px 20px;">¡Gracias por usar nuestros servicios!
    No es necesario que respondas a este correo electrónico.
    Si tienes alguna pregunta o necesitas ayuda, no dudes en contactarnos a través de nuestro sitio web o por correo electrónico 
</p>
<div class="footer">
    <div class="redes-sociales">
        <!-- Redes sociales -->
    </div>
    <div class="aplicaciones">
        <!-- Aplicaciones -->
    </div>
    <div class="ubicacion">
        <!-- Ubicación -->
    </div>
    <p>© 2024 UPDS. Todos los derechos reservados.</p>
</div>
</div>
</body>
</html>
`;
const generateNewUserEmail = (username, link) => {
    return `
  <p class="paragraph">¡Hola ${username}!</p>
  <p class="paragraph">Bienvenido a UPDS App.</p>
  <p class="paragraph">Tu cuenta ha sido creada exitosamente. Accede al sistema haciendo click <a href="${link}" class="link">aquí</a></p>
 `;
};
exports.generateNewUserEmail = generateNewUserEmail;
const generateNewUserEmailCredentials = (username, email, password) => {
    return `
  <p class="paragraph">¡Hola ${username}!</p>
  <p class="paragraph">Bienvenido a Upds App Web, tu cuenta ha sido creada exitosamente. A continuación, encontrarás tus credenciales de acceso:</p>
  <ul class="list">
      <li class="list-item"><strong>Correo:</strong> ${email}</li>
      <li class="list-item"><strong>Contraseña:</strong> ${password}</li>
  </ul>

  <p class="paragraph">Accede mediante el siguiente link</p>

  <a href="https://tarija.upds.edu.bo/PRERELEASE/upds-app" class="link">UPDS APP WEB</a> 
`;
};
exports.generateNewUserEmailCredentials = generateNewUserEmailCredentials;
class TemplateEmail {
    constructor(content) {
        this.content = content;
    }
    toString() {
        return head + header + this.content + footer;
    }
}
exports.TemplateEmail = TemplateEmail;
//# sourceMappingURL=email.js.map