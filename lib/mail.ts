import nodemailer from "nodemailer"

export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  })

  const mailOptions = {
    from: process.env.SMTP_EMAIL,
    to: email,
    subject: "Reset Your Password - A24 World",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px;">
        <h2 style="color: #333;">Password Reset Request</h2>
        <p style="color: #555;">Hello,</p>
        <p style="color: #555;">You recently requested to reset your password for your A24 World account. Click the button below to proceed:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
        </div>
        <p style="color: #555;">If you did not request a password reset, please ignore this email. This link is only valid for the next 1 hour.</p>
        <p style="color: #555;">Thanks,<br/>The A24 World Team</p>
      </div>
    `,
  }

  await transporter.sendMail(mailOptions)
}
