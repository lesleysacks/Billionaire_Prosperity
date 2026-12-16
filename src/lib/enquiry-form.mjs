/**
 * Wires the enquiry form on the contact page. The page markup is rendered by
 * React; this runs once after hydration and keeps the proven DOM behaviour
 * (validation, Apps Script submit, WhatsApp / email handoff).
 */
import {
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
  submitEnquiry,
} from "./enquiry.mjs";

export function applyWhatsappLinks(root = document) {
  const digits = whatsappDigits(SITE.whatsapp);
  root.querySelectorAll("[data-wa]").forEach((el) => {
    const message = el.getAttribute("data-wa-message") || "";
    const href = whatsappLink(SITE.whatsapp, message);
    el.setAttribute("href", href || "contact.html#whatsapp");
    if (digits && href) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.removeAttribute("target");
    }
  });
  const disabled = root.querySelector("[data-wa-disabled]");
  const live = root.querySelector("[data-wa-live]");
  if (disabled && live) {
    disabled.hidden = Boolean(digits);
    live.hidden = !digits;
  }
}

export function initEnquiryForm(form) {
  if (!form) return;

  const endpoint = (SITE.formEndpoint || "").trim();
  const waNumber = whatsappDigits(SITE.whatsapp);
  const emailTo = (SITE.email || "").trim();
  const business = SITE.name;
  const summary = form.querySelector("[data-summary]");
  const submit = form.querySelector("[data-submit]");
  const submitLabel = form.querySelector("[data-submit-label]");
  const result = document.querySelector("[data-result]");
  if (!summary || !submit || !submitLabel || !result) return;

  const resultTitle = result.querySelector("[data-result-title]");
  const resultText = result.querySelector("[data-result-text]");
  const handoff = result.querySelector("[data-handoff]");
  const sendWa = result.querySelector("[data-send-whatsapp]");
  const sendEmail = result.querySelector("[data-send-email]");
  const copyBtn = result.querySelector("[data-copy]");
  const copyLabel = result.querySelector("[data-copy-label]");
  const preview = result.querySelector("[data-preview]");
  const privacy = form.querySelector("[data-privacy]");
  if (!resultTitle || !resultText || !handoff || !sendWa || !sendEmail || !copyBtn || !copyLabel || !preview) return;

  const readyLabel = endpoint ? "Send enquiry" : waNumber ? "Prepare WhatsApp enquiry" : "Prepare enquiry";
  submitLabel.textContent = readyLabel;

  if (privacy) {
    privacy.textContent = endpoint
      ? "Your details are only used to respond to your enquiry. Availability is subject to confirmation. A request is not a confirmed booking."
      : "This page does not store your details or send the enquiry. WhatsApp or email opens only after you choose it, and nothing is delivered until you confirm it there. Availability is subject to confirmation. A request is not a confirmed booking.";
  }

  let formStartedAt = Date.now();

  const field = (name) => form.elements.namedItem(name);
  const dateInput = field("date");
  const serviceSelect = field("service");
  const messageInput = field("message");
  if (!dateInput || !serviceSelect || !messageInput) return;

  const today = (() => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  })();
  dateInput.min = today;

  const allowedServices = [...serviceSelect.options].map((option) => option.value).filter(Boolean);
  const params = new URLSearchParams(window.location.search);
  const preset = resolveServiceValue(params.get("service"), allowedServices);
  const presetNote = form.querySelector("[data-service-preset]");
  if (preset) {
    serviceSelect.value = preset;
    if (presetNote) {
      const label = serviceSelect.selectedOptions[0]?.textContent?.trim() || "This service";
      presetNote.hidden = false;
      presetNote.textContent = `${label} is selected from the page you came from. You can change it before you continue.`;
    }
  }

  const vehicleNote = vehicleEnquiryNote(params.get("vehicle"));
  if (vehicleNote && !messageInput.value.trim()) messageInput.value = vehicleNote;

  // Prefill from the trip planner (quote estimator and availability calendar).
  const prefill = applyPlannerParams(form, params, today);

  if ((preset || vehicleNote || prefill) && window.location.hash !== "#whatsapp") {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  }

  const fieldNames = ["name", "phone", "email", "service", "date", "passengers"];
  let attempted = false;

  const validateField = (name) => {
    const input = field(name);
    if (!input) return true;
    const values = {
      name: field("name").value,
      phone: field("phone").value,
      email: field("email").value,
      service: field("service").value,
      date: field("date").value,
      passengers: field("passengers").value,
    };
    const message = validateEnquiry(values, today)[name] || "";
    const error = form.querySelector(`[data-error-for="${name}"]`);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    input.closest(".field")?.classList.toggle("has-error", Boolean(message));
    if (error) error.textContent = message;
    return !message;
  };

  fieldNames.forEach((name) => {
    const input = field(name);
    if (!input) return;
    const handler = () => {
      if (attempted || input.getAttribute("aria-invalid") === "true") validateField(name);
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
    input.addEventListener("blur", () => {
      if (input.value) validateField(name);
    });
  });

  const serviceLabel = () => serviceSelect.selectedOptions[0]?.textContent?.trim() ?? "";

  const currentMessage = () => {
    const data = new FormData(form);
    const get = (key) => String(data.get(key) ?? "").trim();
    return buildEnquiryMessage(
      {
        name: get("name"),
        phone: get("phone"),
        email: get("email"),
        serviceLabel: serviceLabel(),
        pickup: get("pickup"),
        destination: get("destination"),
        dateLabel: formatTravelDate(get("date")),
        passengers: get("passengers"),
        message: get("message"),
      },
      business,
    );
  };

  const showResult = (mode, extra) => {
    const text = currentMessage();
    preview.value = text;
    result.classList.toggle("is-sent", mode === "sent");
    result.classList.toggle("is-handoff", mode !== "sent");

    if (mode === "sent") {
      resultTitle.textContent = "Thank you — your enquiry has been sent";
      resultText.textContent = extra && extra.enquiryId
        ? `Your enquiry number is ${extra.enquiryId}. We'll get back to you using the details you provided. Availability is subject to confirmation. A request is not a confirmed booking.`
        : "We'll get back to you using the details you provided. Availability is subject to confirmation. A request is not a confirmed booking.";
      handoff.hidden = true;
    } else {
      handoff.hidden = false;
      const channels = [];
      const waHref = whatsappLink(waNumber, text);
      if (waHref) {
        sendWa.href = waHref;
        sendWa.hidden = false;
        channels.push("WhatsApp");
      } else {
        sendWa.hidden = true;
        sendWa.removeAttribute("href");
      }

      const subject = `Enquiry: ${serviceLabel() || "Private transport"}`;
      const emailHref = mailtoLink(emailTo, subject, text);
      if (emailHref) {
        sendEmail.href = emailHref;
        sendEmail.hidden = false;
        channels.push("email");
      } else {
        sendEmail.hidden = true;
        sendEmail.removeAttribute("href");
      }

      const channelText = channels.join(" or ");
      if (mode === "failed") {
        resultTitle.textContent = "We couldn't send your enquiry";
        resultText.textContent = channels.length
          ? `Something went wrong on our side. Please send it via ${channelText} instead. Your details are filled in, and nothing is delivered until you confirm it there.`
          : "Something went wrong on our side. Please copy your enquiry below and try again shortly.";
      } else {
        resultTitle.textContent = "Your enquiry is ready to send";
        resultText.textContent = channels.length
          ? `Nothing has been sent yet. This website does not store enquiries. Continue with ${channelText} and confirm the message there. Availability is subject to confirmation. A request is not a confirmed booking.`
          : "This website does not store enquiries, and a direct contact channel is not available yet. Copy your enquiry below so you can send it once a channel is confirmed. Availability is subject to confirmation. A request is not a confirmed booking.";
      }
    }

    result.hidden = false;
    result.focus({ preventScroll: true });
    result.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(preview.value);
      copyLabel.textContent = "Copied";
    } catch {
      preview.focus();
      preview.select();
      copyLabel.textContent = "Text selected — copy it manually";
    }
    window.setTimeout(() => {
      copyLabel.textContent = "Copy enquiry";
    }, 2000);
  });

  const submitGuard = createSubmitGuard();
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!submitGuard.begin()) return;
    attempted = true;
    const results = fieldNames.map((name) => validateField(name));
    const firstInvalid = fieldNames.find((_, index) => !results[index]);
    summary.hidden = !firstInvalid;
    if (firstInvalid) {
      submitGuard.end();
      field(firstInvalid)?.focus();
      return;
    }

    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    submitLabel.textContent = endpoint ? "Sending…" : "Preparing…";
    result.hidden = true;
    try {
      if (!endpoint) {
        showResult("handoff");
        return;
      }

      const data = new FormData(form);
      const get = (key) => String(data.get(key) ?? "");
      const payload = buildEnquiryPayload({
        name: get("name"),
        phone: get("phone"),
        email: get("email"),
        serviceLabel: serviceLabel(),
        pickup: get("pickup"),
        destination: get("destination"),
        date: get("date"),
        passengers: get("passengers"),
        message: get("message"),
        company: get("company"),
        startedAt: String(formStartedAt),
      });

      if (isHoneypotFilled(payload.company) || isSubmitTimingInvalid(payload.started_at)) {
        showResult("failed");
        return;
      }

      const outcome = await submitEnquiry(endpoint, payload);
      if (!outcome.ok || !outcome.id) {
        showResult("failed");
        return;
      }

      showResult("sent", { enquiryId: outcome.id });
      form.reset();
      attempted = false;
      dateInput.min = today;
      formStartedAt = Date.now();
    } catch {
      showResult("failed");
    } finally {
      submitGuard.end();
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      submitLabel.textContent = readyLabel;
    }
  });
}

/** Fills date, passengers, pickup, destination and the planner note from the URL. */
export function applyPlannerParams(form, params, today) {
  let used = false;
  const set = (name, value) => {
    const input = form.elements.namedItem(name);
    if (!input || !value || String(input.value).trim()) return;
    input.value = value;
    used = true;
  };
  const date = cleanQueryText(params.get("date"), 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date) && date >= today) set("date", date);
  const pax = cleanQueryText(params.get("passengers"), 2);
  if (/^\d{1,2}$/.test(pax) && Number(pax) >= 1 && Number(pax) <= 50) set("passengers", pax);
  set("pickup", cleanQueryText(params.get("pickup"), 120));
  set("destination", cleanQueryText(params.get("destination"), 120));
  set("message", cleanQueryText(params.get("note"), 600));
  return used;
}
