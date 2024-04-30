import * as nodemailer from "nodemailer";

interface EmailConfig {
  from: string;
  to: string;
  subject?: string;
  /*   text?: string; */
  html?: string;
}

export const sendMail = async (config: EmailConfig): Promise<void> => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    auth: {
      user: "servicios.upds.tarija@gmail.com",
      pass: "wkqriehxigqvwmek",
    },
  });

  const {
    from,
    to,
    subject = "Correo electrónico de prueba",
    /*     text = "Este es un correo electrónico de prueba", */
    html,
  } = config;

  const mailOptions: nodemailer.SendMailOptions = {
    from,
    to,
    subject,
    /*     text, */
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("SEND");
  } catch (error) {
    console.error("Error al enviar el correo electrónico:", error);
  }
};
