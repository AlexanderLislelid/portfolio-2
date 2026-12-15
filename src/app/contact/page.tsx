import FormInput from "@/components/forms/FormInput";
export default function ContactPage() {
  return (
    <div className="bg-grid px-4 sm:px-6 max-w-300 mx-auto">
      <div className="max-w-300 mx-auto">
        <p
          aria-hidden="true"
          className="font-mono text-sm text-secondary py-8"
        >{`> open_channel()_`}</p>
        <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] mb-4 lg:text-[72px]">
          get in
          <span className="text-primary block">touch</span>
        </h1>
        <p className="max-w-150">
          Looking for a front-end developer, or just want to talk code? send a
          message and I'll reply within a couple of days.
        </p>
        <form
          action=""
          className="p-4 sm:p-8 bg-surface my-8 flex flex-col gap-4"
        >
          <FormInput
            name="name"
            label="name"
            type="text"
            placeholder="Your name"
          />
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
        </form>
      </div>
    </div>
  );
}
