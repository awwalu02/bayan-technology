import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, phone, email, subject, message } = body;

    console.log("📧 Contact form received:", { name, email, subject }); // Debug log

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("❌ RESEND_API_KEY is missing!");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const { data, error } = await resend.emails.send({
      from: "Bayan Technologies <onboarding@resend.dev>",
      to: "bayantechnologieslimited@gmail.com",
      replyTo: email,
      subject: subject ? `${subject} - ${name}` : `New Contact from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company || 'N/A'}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
        <hr/>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log("✅ Email sent successfully via Resend:", data);
    return NextResponse.json({ success: true });

  } catch (err: any) {
    console.error("Server Error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}