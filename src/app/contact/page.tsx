import ContactCard from "@/components/cards/ContactCard";
import ContactForm from "@/components/forms/ContactForm";
import Overline from "@/components/text/Overline";
export default function ContactPage() {
  return (
    <div className="bg-grid px-4 sm:px-6  mx-auto min-h-screen">
      <div className="max-w-300 mx-auto">
        <div className="py-8">
          <Overline text={`open_channel()_`} />
        </div>
        <h1 className="text-[clamp(36px,12vw,60px)] font-bold uppercase leading-[0.9] mb-4 lg:text-[72px]">
          get in
          <span className="text-primary block">touch</span>
        </h1>
        <p className="max-w-150 mt-6 mb-12">
          Looking for a front-end developer, or just want to talk code? send a
          message and I&apos;ll reply within a couple of days.
        </p>
        <div className="flex gap-8 flex-col md:flex-row my-8">
          <ContactForm />
          <div className="flex flex-col gap-4">
            <ContactCard
              link="https://www.linkedin.com/in/alexander-lislelid-270a74333/"
              linkText="LinkedIn profile page"
              tag="linkedin"
            />
            <ContactCard
              link="https://github.com/AlexanderLislelid"
              linkText="GitHub profile page"
              tag="github"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
