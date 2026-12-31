"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage, type MessageState } from "../actions/send-message";

const initialState: MessageState = {
  status: "idle",
  fields: { email: "", subject: "", message: "" },
  errors: {},
};

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const form = useRef<HTMLFormElement>(null);
  const { errors, fields, status } = state;

  useEffect(() => {
    if (state.status === "invalid") {
      form.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [state]);

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    fields.subject,
  )}&body=${encodeURIComponent(fields.message)}`;

  return (
    <form action={action} className="contact-form" ref={form}>
      <Field error={errors.email} label="Your email" name="email">
        <input
          autoComplete="email"
          defaultValue={fields.email}
          maxLength={254}
          type="email"
        />
      </Field>
      <Field error={errors.subject} label="Subject" name="subject">
        <input defaultValue={fields.subject} maxLength={150} type="text" />
      </Field>
      <Field error={errors.message} label="Message" name="message">
        <textarea defaultValue={fields.message} maxLength={5000} rows={6} />
      </Field>
      <div aria-hidden="true" className="visually-hidden">
        <label>
          Leave this empty
          <input autoComplete="off" name="website" tabIndex={-1} type="text" />
        </label>
      </div>
      <button className="button" disabled={pending} type="submit">
        {pending ? "Sending message" : "Send message"}
      </button>
      <p className="form-status" role="status">
        {!pending && status === "sent" && "Message sent. I’ll reply by email."}
        {!pending && status === "failed" && (
          <>
            Your message didn’t send.{" "}
            <a href={mailto}>Send it from your email app</a> instead.
          </>
        )}
      </p>
    </form>
  );
}

function Field({
  children,
  error,
  label,
  name,
}: {
  children: React.ReactElement<
    React.InputHTMLAttributes<HTMLInputElement> &
      React.TextareaHTMLAttributes<HTMLTextAreaElement>
  >;
  error?: string;
  label: string;
  name: string;
}) {
  const id = `contact-${name}`;
  const Control = children.type;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control
        {...children.props}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
        id={id}
        name={name}
        required
      />
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
