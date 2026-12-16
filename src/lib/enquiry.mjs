/**
 * Enquiry helpers shared by the React pages and the tests.
 *
 * WhatsApp uses the published mobile number. Email uses the address already
 * shown in the site footer. The enquiry form posts to the Google Apps Script
 * web app, which writes confirmed rows to the Enquiries sheet.
 */
const SITE = {
  name: "Billionaire Prosperity",
  /** International digits only, no plus sign. 079 023 5061 → 27790235061. */
  whatsapp: "27790235061",
  /** Published enquiries address. Enables the email handoff; it does not send mail by itself. */
  email: "andremoses100.am@gmail.com",
  /** Google Apps Script web app. Public by design; it is not a secret. */
  formEndpoint:
    "https://script.google.com/macros/s/AKfycbzZxz8HFsoFdJ6IRf3jJ87xUn8vtuT0HeSyCJF_Opb3SyE7TQj2VSgo1jPQemOg71FWPw/exec",
};

const DEFAULT_WHATSAPP_TEXT = "Hello, I'd like to enquire about private transport.";

function whatsappDigits(raw) {
  const digits = String(raw ?? "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : "";
}

function whatsappLink(number, message) {
  const digits = whatsappDigits(number);
  if (!digits) return "";
  const text = String(message ?? "").trim() || DEFAULT_WHATSAPP_TEXT;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function mailtoLink(address, subject, body) {
  const email = String(address ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function cleanQueryText(value, maxLen) {
  if (typeof value !== "string") return "";
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned || cleaned.length > maxLen || /[<>]/.test(cleaned)) return "";
  return cleaned;
}

function resolveServiceValue(raw, allowed) {
  const value = cleanQueryText(raw, 40);
  if (!value || !Array.isArray(allowed) || !allowed.includes(value)) return "";
  return value;
}

function vehicleEnquiryNote(raw) {
  const name = cleanQueryText(raw, 80);
  return name ? `I would like to enquire about the ${name}.` : "";
}

function validateEnquiry(values, today) {
  const name = String(values.name ?? "");
  const phone = String(values.phone ?? "");
  const email = String(values.email ?? "");
  const service = String(values.service ?? "");
  const date = String(values.date ?? "");
  const passengers = String(values.passengers ?? "");
  const errors = {
    name: name.trim().length < 2 ? "Please enter your name." : "",
    phone: "",
    email: "",
    service: service ? "" : "Please choose a service.",
    date: date && date < today ? "Please choose today or a future date." : "",
    passengers: "",
  };

  if (!phone.trim()) {
    errors.phone = "Please enter a phone or WhatsApp number.";
  } else {
    const digits = phone.replace(/\D/g, "");
    if (!/^[\d\s+()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number, e.g. +27 82 123 4567.";
    }
  }

  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (passengers) {
    const count = Number(passengers);
    if (!Number.isInteger(count) || count < 1 || count > 50) {
      errors.passengers = "Please enter a whole number of passengers between 1 and 50.";
    }
  }

  return errors;
}

function formatTravelDate(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function buildEnquiryMessage(fields, businessName) {
  const rows = [
    ["Name", fields.name],
    ["Phone / WhatsApp", fields.phone],
    ["Email", fields.email],
    ["Service", fields.serviceLabel],
    ["Pickup location", fields.pickup],
    ["Destination", fields.destination],
    ["Travel date", fields.dateLabel],
    ["Passengers", fields.passengers],
  ];
  const lines = rows
    .filter(([, value]) => String(value ?? "").trim())
    .map(([label, value]) => `${label}: ${String(value).trim()}`);
  const message = String(fields.message ?? "").trim();
  return [`Enquiry for ${businessName}`, "", ...lines, ...(message ? ["", "Message:", message] : [])].join("\n");
}

function isHoneypotFilled(value) {
  return Boolean(String(value ?? "").trim());
}

function isSubmitTimingInvalid(startedAt, now = Date.now()) {
  if (startedAt == null || startedAt === "") return false;
  const started = Number(startedAt);
  if (!Number.isFinite(started) || started <= 0) return true;
  if (started > now + 5 * 60 * 1000) return true;
  if (now - started < 400) return true;
  if (now - started > 7 * 24 * 60 * 60 * 1000) return true;
  return false;
}

function createSubmitGuard() {
  let busy = false;
  return {
    begin() {
      if (busy) return false;
      busy = true;
      return true;
    },
    end() {
      busy = false;
    },
    isBusy() {
      return busy;
    },
  };
}

function buildEnquiryPayload(fields) {
  const pickup = String(fields.pickup ?? "").trim();
  const destination = String(fields.destination ?? "").trim();
  const userMessage = String(fields.message ?? "").trim();
  const messageParts = [];
  if (pickup) messageParts.push(`Pickup: ${pickup}`);
  if (destination) messageParts.push(`Destination: ${destination}`);
  if (userMessage) {
    if (messageParts.length) messageParts.push("", userMessage);
    else messageParts.push(userMessage);
  }

  return {
    name: String(fields.name ?? "").trim(),
    phone: String(fields.phone ?? "").trim(),
    email: String(fields.email ?? "").trim(),
    service: String(fields.serviceLabel ?? fields.service ?? "").trim(),
    travel_date: String(fields.date ?? fields.travel_date ?? "").trim(),
    passengers: String(fields.passengers ?? "").trim(),
    message: messageParts.join("\n"),
    source: "Website",
    company: String(fields.company ?? ""),
    started_at: String(fields.startedAt ?? fields.started_at ?? ""),
  };
}

function encodeEnquiryBody(payload) {
  const body = new URLSearchParams();
  Object.entries(payload).forEach(([key, value]) => {
    body.set(key, String(value ?? ""));
  });
  return body.toString();
}

function parseEnquiryResponse(text, httpOk, responseType) {
  if (responseType === "opaque" || responseType === "error") {
    return { ok: false, error: "opaque" };
  }
  if (!httpOk) return { ok: false, error: "http" };
  const raw = String(text ?? "").trim();
  if (!raw) return { ok: false, error: "empty" };
  try {
    const data = JSON.parse(raw);
    const id = data && typeof data.id === "string" ? data.id.trim() : "";
    if (data && data.status === "ok" && /^BP-\d{4,}$/.test(id)) {
      return { ok: true, id, duplicate: Boolean(data.duplicate) };
    }
    return { ok: false, error: (data && data.error) || "invalid" };
  } catch {
    return { ok: false, error: "parse" };
  }
}

async function submitEnquiry(endpoint, payload, fetchFn = fetch) {
  const url = String(endpoint ?? "").trim();
  if (!url) return { ok: false, error: "config" };

  const response = await fetchFn(url, {
    method: "POST",
    mode: "cors",
    redirect: "follow",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: encodeEnquiryBody(payload),
  });

  const type = response && response.type ? response.type : "";
  if (type === "opaque") return { ok: false, error: "opaque" };

  const httpOk = Boolean(response && response.ok);
  let text = "";
  try {
    text = response && typeof response.text === "function" ? await response.text() : "";
  } catch {
    return { ok: false, error: "empty" };
  }
  return parseEnquiryResponse(text, httpOk, type);
}

export {
  SITE,
  whatsappDigits,
  whatsappLink,
  mailtoLink,
  cleanQueryText,
  resolveServiceValue,
  vehicleEnquiryNote,
  validateEnquiry,
  formatTravelDate,
  buildEnquiryMessage,
  isHoneypotFilled,
  isSubmitTimingInvalid,
  createSubmitGuard,
  buildEnquiryPayload,
  encodeEnquiryBody,
  parseEnquiryResponse,
  submitEnquiry,
};
