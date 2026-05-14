import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";

interface BookingData {
  name: string;
  email: string;
  phone: string;
  session: string;
  date: string;
  time: string;
}

interface ContactData {
  name: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
}

function buildBookingHtml(data: BookingData): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; background: #f5f0eb; border-radius: 12px;">
      <div style="background: #134e4a; color: #f5f0eb; padding: 24px 32px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 600;">New Booking Request</h1>
        <p style="margin: 8px 0 0; font-size: 14px; opacity: 0.7;">BioPlex Biokinetics</p>
      </div>
      <div style="background: #ffffff; padding: 24px 32px; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 10px 0; color: #6b7280; width: 140px;">Full Name</td><td style="padding: 10px 0; font-weight: 500;">${data.name}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Email</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.email}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Phone</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.phone || "Not provided"}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Session</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.session}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Date</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.date}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Time</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.time}</td></tr>
        </table>
      </div>
      <p style="text-align: center; font-size: 12px; color: #9ca3af; margin-top: 16px;">This booking was submitted through the BioPlex website.</p>
    </div>
  `;
}

function buildContactHtml(data: ContactData): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; background: #f5f0eb; border-radius: 12px;">
      <div style="background: #134e4a; color: #f5f0eb; padding: 24px 32px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 600;">New Contact Enquiry</h1>
        <p style="margin: 8px 0 0; font-size: 14px; opacity: 0.7;">BioPlex Biokinetics</p>
      </div>
      <div style="background: #ffffff; padding: 24px 32px; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 10px 0; color: #6b7280; width: 140px;">Full Name</td><td style="padding: 10px 0; font-weight: 500;">${data.name}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Email</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.email}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Phone</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.phone || "Not provided"}</td></tr>
          <tr><td style="padding: 10px 0; color: #6b7280; border-top: 1px solid #f3f4f6;">Reason</td><td style="padding: 10px 0; font-weight: 500; border-top: 1px solid #f3f4f6;">${data.reason}</td></tr>
        </table>
        <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #f3f4f6;">
          <p style="color: #6b7280; font-size: 13px; margin-bottom: 8px;">Message</p>
          <p style="font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
        </div>
      </div>
      <p style="text-align: center; font-size: 12px; color: #9ca3af; margin-top: 16px;">This enquiry was submitted through the BioPlex website.</p>
    </div>
  `;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { type, to, data } = body;

    if (!type || !to || !data) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: type, to, data" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let subject: string;
    let html: string;

    if (type === "booking") {
      subject = `New Booking: ${data.session} — ${data.name}`;
      html = buildBookingHtml(data as BookingData);
    } else if (type === "contact") {
      subject = `New Enquiry: ${data.reason} — ${data.name}`;
      html = buildContactHtml(data as ContactData);
    } else {
      return new Response(
        JSON.stringify({ error: "Invalid type. Must be 'booking' or 'contact'." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!RESEND_API_KEY) {
      console.log("RESEND_API_KEY not configured — logging email content instead");
      console.log("To:", to);
      console.log("Subject:", subject);
      console.log("HTML:", html);
      return new Response(
        JSON.stringify({ success: true, message: "Email logged (RESEND_API_KEY not configured)" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "BioPlex <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const error = await resendResponse.text();
      console.error("Resend API error:", error);
      return new Response(
        JSON.stringify({ error: "Failed to send email" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const result = await resendResponse.json();

    return new Response(
      JSON.stringify({ success: true, id: result.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Edge function error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
