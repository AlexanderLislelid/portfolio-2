import ContactCard from "@/components/cards/ContactCard";
import ContactForm from "@/components/forms/ContactForm";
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
        <div className="flex gap-4 flex-col md:flex-row my-8">
          <ContactForm />
          <div>
            <ContactCard
              link="https://www.linkedin.com/in/alexander-lislelid-270a74333/"
              linkText="linkedin profile page"
              tag="linkedin"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
