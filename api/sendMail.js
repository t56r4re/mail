import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { user_email, name, time, message, user_name, trxid, access_link } = req.body;

  try {
    // Gmail transporter setup
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS, // App Password ব্যবহার করতে হবে
      },
    });

    // Custom email template
    const mailBody = `
🌟 পেমেন্ট সফল! অভিনন্দন 🌟
👤
${name}
${time}
${message}

হ্যালো ${user_name},

আপনার Transaction ID: ${trxid} সফলভাবে যাচাই হয়েছে!

📦 Product: WinMaster Suite (Lifetime Access)

🔥 আপনার এক্সেস লিংক: ${access_link}

⚠️ গুরুত্বপূর্ণ: এই ইমেইল শেয়ার করবেন না!

© ২০২৬ WinMaster Suite. সকল অধিকার সংরক্ষিত।

📱 সাহায্য: WhatsApp +8801853978790
`;

    // Mail options
    let mailOptions = {
      from: process.env.GMAIL_USER,
      to: user_email,
      subject: "পেমেন্ট সফল - WinMaster Suite Access",
      text: mailBody,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Mail sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to send mail." });
  }
}
