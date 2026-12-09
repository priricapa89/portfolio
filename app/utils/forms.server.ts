// Shared input handling for the form endpoints. Server only.

export function clean(value: FormDataEntryValue | null, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** For single-line fields: no line breaks, so they are safe in an email subject. */
export function cleanLine(value: FormDataEntryValue | null, max = 120) {
  return clean(value, max).replace(/[\r\n]+/g, " ");
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Stops a spreadsheet from running what someone typed as a formula. */
export function sheetSafe(value: string) {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}
