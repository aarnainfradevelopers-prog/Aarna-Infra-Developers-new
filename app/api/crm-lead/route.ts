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
  role?: string;
  department?: string;
  experience?: string;
  resumeLink?: string;
  resumeFileName?: string;
  resumeFileSize?: string;
  resumeMimeType?: string;
  resumeBase64?: string;
  applicationType?: string;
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
    const role = String(body.role || "").trim();
    const department = String(body.department || "").trim();
    const experience = String(body.experience || "").trim();
    const resumeLink = String(body.resumeLink || "").trim();
    const resumeFileName = String(body.resumeFileName || "").trim();
    const resumeFileSize = String(body.resumeFileSize || "").trim();
    const resumeMimeType = String(body.resumeMimeType || "").trim();
    const resumeBase64 = String(body.resumeBase64 || "").trim();
    const applicationType = String(body.applicationType || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone are required." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const crmPayload: Record<string, string> = {
      name,
      phone,
      email,
      project,
      message,
      source,
      pageUrl,
      submittedAt: new Date().toISOString(),
    };

    if (role) crmPayload.role = role;
    if (department) crmPayload.department = department;
    if (experience) crmPayload.experience = experience;
    if (resumeLink) crmPayload.resumeLink = resumeLink;
    if (resumeFileName) crmPayload.resumeFileName = resumeFileName;
    if (resumeFileSize) crmPayload.resumeFileSize = resumeFileSize;
    if (resumeMimeType) crmPayload.resumeMimeType = resumeMimeType;
    if (applicationType) crmPayload.applicationType = applicationType;

    const forwardToCrm = async (payload: Record<string, string>) => {
      const crmResponse = await fetch(CRM_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });

      const responseText = await crmResponse.text().catch(() => "");
      let crmData: {
        ok?: boolean;
        success?: boolean;
        message?: string;
      } | null = null;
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

      const ok =
        crmResponse.ok &&
        crmData?.ok !== false &&
        crmData?.success !== false;

      return { ok, status: crmResponse.status, responseText };
    };

    const payloadWithFile = resumeBase64
      ? { ...crmPayload, resumeBase64 }
      : crmPayload;

    let result = await forwardToCrm(payloadWithFile);

    // If the webhook rejects a large base64 attachment, retry once with metadata only
    if (!result.ok && resumeBase64) {
      result = await forwardToCrm(crmPayload);
    }

    if (!result.ok) {
      console.error(
        "CRM webhook responded with error:",
        result.status,
        result.responseText
      );
      return NextResponse.json(
        { success: false, status: result.status },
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
