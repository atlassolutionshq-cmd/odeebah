import type { Metadata } from "next";
import { CONTACT, SOCIAL } from "@/lib/constants";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Odeebah — located in Gulberg Greens, Islamabad.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            We would love to hear from you.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
                Address
              </h2>
              <p className="mt-2 text-sm text-stone-600">{CONTACT.address}</p>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
                WhatsApp
              </h2>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-stone-600 hover:text-stone-900 transition-colors"
              >
                {CONTACT.whatsapp}
              </a>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
                Email
              </h2>
              <a
                href={CONTACT.emailUrl}
                className="mt-2 block text-sm text-stone-600 hover:text-stone-900 transition-colors"
              >
                {CONTACT.email}
              </a>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
                Social
              </h2>
              <div className="mt-2 flex gap-4">
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={SOCIAL.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="aspect-[16/9] rounded-lg overflow-hidden bg-stone-200 border border-stone-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53086.77609456602!2d72.94689785!3d33.66948595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfa83d6d55c9%3A0x5af3f4c5b6c5d6e7!2sGulberg%20Greens%2C%20Islamabad!5e0!3m2!1sen!2s!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gulberg Greens, Islamabad"
              />
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-900 mb-6">
              Send us a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
