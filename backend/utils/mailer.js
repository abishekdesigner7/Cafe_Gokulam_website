const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'abishek.designer7@gmail.com',
    pass: 'xnrx mhlj djtt nwzn',
  },
});

async function sendReservationEmail(data) {
  await transporter.sendMail({
    from: '"Cafe Gokulam" <abishek.designer7@gmail.com>',
    to: 'abishek.designer7@gmail.com',
    subject: `New Reservation — ${data.name} on ${data.date} at ${data.time}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#fffdf8;border:1px solid #e8d5c0;border-radius:12px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#3B1F0A,#6B3410);padding:28px 32px;">
          <h1 style="color:#C8963E;font-size:22px;margin:0;">☕ Cafe Gokulam</h1>
          <p style="color:rgba(255,255,255,0.7);margin:6px 0 0;font-size:13px;">New Table Reservation</p>
        </div>
        <div style="padding:28px 32px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;width:140px;">Full Name</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.name}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Email</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.email}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Phone</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.phone}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Date</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.date}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Time</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.time}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Guests</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.guests}</td></tr>
            <tr><td style="padding:10px 0;color:#a07050;font-size:13px;">Special Requests</td><td style="padding:10px 0;font-weight:600;color:#3B1F0A;">${data.message || 'None'}</td></tr>
          </table>
        </div>
        <div style="background:#fdf0dc;padding:16px 32px;text-align:center;">
          <p style="color:#a07050;font-size:12px;margin:0;">Cafe Gokulam · AECS Layout A Block, Bengaluru · +91 82170 15391</p>
        </div>
      </div>
    `,
  });
}

async function sendContactEmail(data) {
  await transporter.sendMail({
    from: '"Cafe Gokulam" <abishek.designer7@gmail.com>',
    to: 'abishek.designer7@gmail.com',
    subject: `New Message — ${data.subject} from ${data.name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#fffdf8;border:1px solid #e8d5c0;border-radius:12px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#3B1F0A,#6B3410);padding:28px 32px;">
          <h1 style="color:#C8963E;font-size:22px;margin:0;">☕ Cafe Gokulam</h1>
          <p style="color:rgba(255,255,255,0.7);margin:6px 0 0;font-size:13px;">New Contact Message</p>
        </div>
        <div style="padding:28px 32px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;width:140px;">Full Name</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.name}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Email</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.email}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;color:#a07050;font-size:13px;">Subject</td><td style="padding:10px 0;border-bottom:1px solid #f0e0cc;font-weight:600;color:#3B1F0A;">${data.subject}</td></tr>
            <tr><td style="padding:10px 0;color:#a07050;font-size:13px;vertical-align:top;">Message</td><td style="padding:10px 0;font-weight:600;color:#3B1F0A;">${data.message}</td></tr>
          </table>
        </div>
        <div style="background:#fdf0dc;padding:16px 32px;text-align:center;">
          <p style="color:#a07050;font-size:12px;margin:0;">Cafe Gokulam · AECS Layout A Block, Bengaluru · +91 82170 15391</p>
        </div>
      </div>
    `,
  });
}

module.exports = { sendReservationEmail, sendContactEmail };
