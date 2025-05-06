"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMail = void 0;
const nodemailer = require("nodemailer");
const sendMail = async (config) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        auth: {
            user: "servicios.upds.tarija@gmail.com",
            pass: "wkqriehxigqvwmek",
        },
    });
    const { from, to, subject = "Correo electrónico de prueba", 
    /*     text = "Este es un correo electrónico de prueba", */
    html, } = config;
    const mailOptions = {
        from,
        to,
        subject,
        /*     text, */
        html,
    };
    try {
        await transporter.sendMail(mailOptions);
        console.log("SEND");
    }
    catch (error) {
        console.error("Error al enviar el correo electrónico:", error);
    }
};
exports.sendMail = sendMail;
//# sourceMappingURL=send-email.js.map