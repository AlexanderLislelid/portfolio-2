"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";
import FormInput from "./FormInput";

const initialState: ContactState = {};

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendMessage,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="p-4 sm:p-8 bg-surface my-8 flex flex-col gap-4"
    >
      <FormInput name="name" label="name" type="text" placeholder="Your name" />
      <FormInput
        name="email"
        label="email"
        type="email"
        placeholder="you@example.com"
      />
      <FormInput
        name="subject"
        label="subject"
        type="text"
        placeholder="What's it about?"
      />
      <FormInput
        name="message"
        label="message"
        type="textarea"
        placeholder="Write your message..."
      />

      <button type="submit" disabled={pending}>
        {pending ? "Sending..." : "Send message"}
      </button>

      <p aria-live="polite">
        {state.error && <span className="text-secondary">{state.error}</span>}
        {state.success && <span className="text-primary">Message sent!</span>}
      </p>
    </form>
  );
}
