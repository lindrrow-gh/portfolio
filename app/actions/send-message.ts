"use server";

import { profile } from "../data/portfolio";

export interface MessageFields {
  email: string;
  subject: string;
  message: string;
}

export interface MessageState {
  status: "idle" | "invalid" | "sent" | "failed";
  fields: MessageFields;
  errors: Partial<MessageFields>;
}

const LIMITS = { email: 254, subject: 150, message: 5000 };
const EMAIL_PATTERN = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const EMPTY: MessageFields = { email: "", subject: "", message: "" };

function readField(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function validate(fields: MessageFields): Partial<MessageFields> {
  const errors: Partial<MessageFields> = {};

  if (!EMAIL_PATTERN.test(fields.email) || fields.email.length > LIMITS.email) {
    errors.email = "Enter your email address, like name@company.com.";
  }

  if (!fields.subject) {
    errors.subject = "Enter a subject.";
  } else if (fields.subject.length > LIMITS.subject) {
    errors.subject = `Keep the subject under ${LIMITS.subject} characters.`;
  }

  if (!fields.message) {
    errors.message = "Enter your message.";
  } else if (fields.message.length > LIMITS.message) {
    errors.message = `Keep the message under ${LIMITS.message} characters.`;
  }

  return errors;
}

/** Emails a message from the contact form, with replies going to the sender. */
export async function sendMessage(
  _previous: MessageState,
  form: FormData,
): Promise<MessageState> {
  const fields: MessageFields = {
    email: readField(form, "email"),
    subject: readField(form, "subject").replace(/\s+/g, " "),
    message: readField(form, "message"),
  };

  // People never see this field, so only a bot fills it in. Let it think it won.
  if (readField(form, "website")) {
    return { status: "sent", fields: EMPTY, errors: {} };
  }

  const errors = validate(fields);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", fields, errors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("The contact form needs RESEND_API_KEY. See README.md.");
    return { status: "failed", fields, errors: {} };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [profile.email],
        reply_to: fields.email,
        subject: `Portfolio: ${fields.subject}`,
        text: `From: ${fields.email}\n\n${fields.message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("Resend refused a contact message:", response.status);
      return { status: "failed", fields, errors: {} };
    }
  } catch (error) {
    console.error(
      "Could not reach Resend:",
      error instanceof Error ? error.name : "unknown error",
    );
    return { status: "failed", fields, errors: {} };
  }

  return { status: "sent", fields: EMPTY, errors: {} };
}
