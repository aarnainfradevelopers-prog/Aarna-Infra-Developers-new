import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CRM_WEBHOOK_URL =
  process.env.CRM_WEBHOOK_URL ||
  "https://www.aarnainfradevelopers.in/api/hooks/web/aarnainfra/588ef461a020945a0a7b50e8302983a90ef21403659dcf94";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "Cache-Control": "no-store, max-age=0",
};

type LeadBody = {
  name?: string;
  phone?: string;
  email?: string;
  project?: string;
  message?: string;
  source?: string;
  pageUrl?: string;
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadBody;
    const name = String(body.name || "").trim();
    const rawDigits = String(body.phone || "").replace(/\D/g, "");
    const phone =
      rawDigits.length === 12 && rawDigits.startsWith("91")
        ? rawDigits.slice(2)
        : rawDigits.length === 11 && rawDigits.startsWith("0")
          ? rawDigits.slice(1)
          : rawDigits;
    const email = String(body.email || "").trim();
    const project = String(body.project || "").trim();
    const message = String(body.message || "").trim();
    const source = String(body.source || "Website Contact Form").trim();
    const pageUrl = String(body.pageUrl || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone are required." },
        { status: 400, headers: CORS_HEADERS }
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
        Accept: "application/json",
      },
      body: JSON.stringify(crmPayload),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const responseText = await crmResponse.text().catch(() => "");
    let crmData: { ok?: boolean; success?: boolean; message?: string } | null =
      null;
    if (responseText) {
      try {
        crmData = JSON.parse(responseText) as {
          ok?: boolean;
          success?: boolean;
          message?: string;
        };
      } catch {
        crmData = null;
      }
    }

    if (
      !crmResponse.ok ||
      crmData?.ok === false ||
      crmData?.success === false
    ) {
      console.error(
        "CRM webhook responded with error:",
        crmResponse.status,
        responseText
      );
      return NextResponse.json(
        { success: false, status: crmResponse.status },
        { status: 502, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json({ success: true }, { headers: CORS_HEADERS });
  } catch (error) {
    console.error("CRM lead forwarding failed:", error);
    return NextResponse.json(
      { success: false, error: "Failed to forward lead to CRM." },
      { status: 502, headers: CORS_HEADERS }
    );
  }
}
