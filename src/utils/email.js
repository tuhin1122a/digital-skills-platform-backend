const nodemailer = require("nodemailer");

async function sendResetPasswordEmail(email, name, resetUrl) {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"DigitalCert" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset your password",
    html: `<p>Hi ${name},</p>
           <p>You requested to reset your password. Click the link below to reset it:</p>
           <a href="${resetUrl}">${resetUrl}</a>
           <p>This link is valid for 1 hour.</p>`,
  };

  await transporter.sendMail(mailOptions);
}

module.exports = { sendResetPasswordEmail };
