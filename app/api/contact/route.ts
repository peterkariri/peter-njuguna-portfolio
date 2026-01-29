import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Configure email transporter
    // Note: In production, these should be environment variables
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // e.g., peternjugunaw25@gmail.com
        pass: process.env.EMAIL_PASS, // App Password
      },
    })

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "peternjugunaw25@gmail.com", // Your email
      subject: `Portfolio Contact: ${subject || "No Subject"}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #F5734A;">New Message from Portfolio</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 10px;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p style="font-size: 12px; color: #888; margin-top: 20px;">Sent from your portfolio website.</p>
        </div>
      `,
    }

    // Verify transporter connection (optional but good for debugging)
    // await transporter.verify()

    // Send email
    // await transporter.sendMail(mailOptions)

    // For now, since we might not have ENV vars set up, we'll log it and simulate success
    // remove the conditional when real credentials are provided
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      console.log("Email sent successfully using Nodemailer");
    } else {
      console.log("Email credentials not found. Simulating email send:", mailOptions);
      // Simulate delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    return NextResponse.json({ message: "Message sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to send message. Please try again later." }, { status: 500 })
  }
}
