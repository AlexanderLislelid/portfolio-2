"use client";

import { useActionState, useEffect, useState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";
import FormInput from "./FormInput";

const initialState: ContactState = {};

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendMessage,
    initialState,
  );

  const [hiddenState, setHiddenState] = useState<ContactState | null>(null);
  const showSent = !!state.success && hiddenState !== state;

  useEffect(() => {
    if (!state.success) return;
    const timer = setTimeout(() => setHiddenState(state), 3000);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <form
      action={formAction}
      className="p-4 sm:p-8 bg-surface flex flex-col gap-4 flex-1 border border-border"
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

      <p aria-live="polite">
        {state.error && <span className="text-secondary">{state.error}</span>}
        {showSent && <span className="text-primary">Message sent!</span>}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="bg-primary font-mono text-bg px-6 py-3 [clip-path:polygon(0_0,100%_0,100%_65%,90%_100%,0_100%)] self-start text-[15px] transition-colors duration-400 hover:bg-secondary focus-visible:bg-secondary cursor-pointer"
      >
        {pending ? "sending..." : "send_message()"}
      </button>
    </form>
  );
}
