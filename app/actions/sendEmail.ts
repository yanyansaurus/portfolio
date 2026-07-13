"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmailAction(formData: { name: string; email: string; message: string }) {
  const { name, email, message } = formData;

  if (!name || !email || !message) {
    return { success: false, error: "Missing required fields" };
  }

  try {
    const data = await resend.emails.send({
      from: "Portfolio Contact Form <onboarding@resend.dev>", // Resend's testing sender
      to: "adrianenathanielpena@gmail.com", // Delivered to your inbox
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (data.error) {
      console.error("Resend API Error:", data.error);
      return { success: false, error: data.error.message };
    }

    return { success: true };
  } catch (error) {
    console.error("Email Sending Error:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to send email" };
  }
}
