const STORAGE_KEY = "bds_saved_leads_v1";

export function buildWhatsAppUrl(whatsappNumber, lead) {
  const lines = [
    "*Bharat Digital Studio (Since 2003) — Quotation Request*",
    "",
    `*Name:* ${lead.name || "Client"}`,
    lead.phone ? `*Phone:* ${lead.phone}` : null,
    `*Category / Service:* ${lead.shootType || "General Enquiry"}`,
    lead.packageName ? `*Selected Package:* ${lead.packageName}` : null,
    lead.eventDate ? `*Preferred Date:* ${lead.eventDate}` : null,
    lead.location ? `*Location:* ${lead.location}` : null,
    lead.message ? `*Details:* ${lead.message}` : null,
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${whatsappNumber}?text=${text}`;
}

export function getLocalLeads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveLead(leadData) {
  const lead = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...leadData,
  };
  try {
    const existing = getLocalLeads();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([lead, ...existing]));
  } catch {
    // Ignore storage quota issues
  }
  return { lead };
}

export function deleteLocalLead(id) {
  try {
    const updated = getLocalLeads().filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
