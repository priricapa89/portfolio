import type { ActionFunctionArgs } from "react-router";
import { Resend } from "resend";
import { clean, cleanLine, escapeHtml, isEmail } from "~/utils/forms.server";
import { looksLikeBot, turnstileSiteKey, verifyTurnstile } from "~/utils/antispam.server";

/** Handles the contact form and the PriFit waitlist. Collects only what is needed to reply. */

const NOTIFY_TO = "pri.ricapa89@gmail.com";
const WAITLIST = "PriFit waitlist";

function fail(error: string, errorEs: string) {
  return { success: false, error, errorEs };
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #f4eae3;font-size:13px;font-weight:600;color:#9c5b4e;width:130px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #f4eae3;font-size:14px;color:#211e1c;">${escapeHtml(value)}</td>
    </tr>`;
}

/** GET: tells the static PriFit page whether to show the Turnstile check, and with which public key. */
export function loader() {
  return Response.json(
    { turnstileSiteKey: turnstileSiteKey() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== "POST") {
    return Response.json({ success: false, error: "Method not allowed." }, { status: 405 });
  }

  const formData = await request.formData();

  // Hidden trap fields and the time check. Bots get a normal "sent" reply so they learn nothing.
  if (looksLikeBot(formData)) return { success: true };

  const name =
    cleanLine(formData.get("name")) ||
    cleanLine(`${formData.get("firstName") ?? ""} ${formData.get("lastName") ?? ""}`);
  const email = cleanLine(formData.get("email"), 254);
  const interest = cleanLine(formData.get("interest"), 80);
  const message = clean(formData.get("message"), 5000);
  const consent = formData.get("consent") === "yes";
  const isWaitlist = interest === WAITLIST;

  if (!email || !message || (!name && !isWaitlist)) {
    return fail("Please fill in your name, email and message.", "Completa tu nombre, correo y mensaje.");
  }
  if (!isEmail(email)) {
    return fail("That email address does not look right.", "Ese correo no parece correcto.");
  }
  if (!consent) {
    return fail(
      "Please tick the consent box so your details can be used to reply.",
      "Marca la casilla de consentimiento para poder usar tus datos y responderte.",
    );
  }

  if (!(await verifyTurnstile(formData, request))) {
    return fail(
      "The security check did not pass. Please wait for it to finish and try again.",
      "La verificación de seguridad no pasó. Espera a que termine e inténtalo de nuevo.",
    );
  }

  const generic = fail(
    "Your message was not sent. Please email pricilla.ricapa@pricapa.com.",
    "Tu mensaje no se envió. Escribe a pricilla.ricapa@pricapa.com.",
  );

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "PRicapa.com <onboarding@resend.dev>",
      to: NOTIFY_TO,
      replyTo: email,
      subject: `New message from ${name || email}: ${interest || "General inquiry"}`,
      html: `
        <div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#211e1c;">
          <div style="background:linear-gradient(135deg,#9c5b4e,#a8624f);padding:28px 32px;border-radius:12px 12px 0 0;">
            <p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#fff;">PRicapa.com</p>
            <h1 style="margin:8px 0 0;font-size:22px;color:#fff;font-weight:700;">New ${isWaitlist ? "PriFit waitlist sign-up" : "contact form submission"}</h1>
          </div>
          <div style="background:#fff;padding:32px;border:1px solid #f4eae3;border-top:none;border-radius:0 0 12px 12px;">
            <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
              ${row("Name", name || "Not given")}
              ${row("Email", email)}
              ${row("Interested in", interest || "Not specified")}
              ${row("Consent", `Agreed on ${new Date().toISOString()}`)}
            </table>
            <p style="margin:0 0 8px;font-size:13px;font-weight:600;color:#9c5b4e;">Message</p>
            <div style="background:#faf3ee;border-left:3px solid #9c5b4e;border-radius:4px;padding:16px 20px;font-size:14px;line-height:1.75;color:#4a423d;white-space:pre-wrap;">${escapeHtml(message)}</div>
            <p style="margin:24px 0 0;font-size:12px;color:#635952;">Reply directly to this email to respond.</p>
          </div>
        </div>
      `,
    });
    if (error) {
      console.error("Resend error:", error);
      return generic;
    }
  } catch (error) {
    console.error("Resend failed:", error);
    return generic;
  }

  return { success: true };
}
