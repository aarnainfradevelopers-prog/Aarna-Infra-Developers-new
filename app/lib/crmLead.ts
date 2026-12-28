export type CrmLeadPayload = {
  name: string;
  phone: string;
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

/**
 * Posts a lead or career application payload to `/api/crm-lead` with no-store caching
 * and one automatic retry to handle transient mobile network drops.
 */
export async function postCrmLead(payload: CrmLeadPayload): Promise<void> {
  const crmEndpoint =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/crm-lead`
      : "/api/crm-lead";

  const body = JSON.stringify({
    ...payload,
    pageUrl:
      payload.pageUrl ??
      (typeof window !== "undefined" ? window.location.href : ""),
  });

  const sendOnce = async () => {
    const res = await fetch(crmEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
      body,
    });
    if (!res.ok) {
      throw new Error(`CRM webhook returned ${res.status}`);
    }
  };

  try {
    await sendOnce();
  } catch {
    await sendOnce();
  }
}
