import { NextRequest, NextResponse } from "next/server";

const CRM_WEBHOOK_URL =
  process.env.CRM_WEBHOOK_URL ||
  "https://www.aarnainfradevelopers.in/api/hooks/web/aarnainfra/588ef461a020945a0a7b50e8302983a90ef21403659dcf94";

type LeadBody = {
  name?: string;
  phone?: string;
  email?: string;
  project?: string;
  message?: string;
  source?: string;
  pageUrl?: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadBody;
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const project = String(body.project || "").trim();
    const message = String(body.message || "").trim();
    const source = String(body.source || "Website Contact Form").trim();
    const pageUrl = String(body.pageUrl || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone are required." },
        { status: 400 }
      );
    }

    const crmPayload = {
      name,
      phone,
      email,
      project,
      message,
      source,
      pageUrl,
      submittedAt: new Date().toISOString(),
    };

    const crmResponse = await fetch(CRM_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(crmPayload),
      signal: AbortSignal.timeout(10000),
    });

    if (!crmResponse.ok) {
      const responseText = await crmResponse.text().catch(() => "");
      console.error(
        "CRM webhook responded with error:",
        crmResponse.status,
        responseText
      );
      return NextResponse.json(
        { success: false, status: crmResponse.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CRM lead forwarding failed:", error);
    return NextResponse.json(
      { success: false, error: "Failed to forward lead to CRM." },
      { status: 502 }
    );
  }
}
