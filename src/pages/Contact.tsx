import Reveal from "../components/Reveal";
import BookingForm from "../components/BookingForm";
import { useI18n } from "../i18n/LanguageContext";
import { CONTACT } from "../i18n/dict";

export default function Contact() {
  const { t } = useI18n();
  return (
    <div className="page-enter pt-28 sm:pt-32 pb-20 md:pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.contact.kicker}</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tighter text-[#191919] font-normal">
            {t.contact.title}
          </h1>
          <p className="mt-5 text-sm md:text-base text-[#191919]/70 leading-relaxed">{t.contact.lead}</p>

          <div className="mt-10 space-y-6">
            <ContactLine label={t.contact.call} href={`tel:${CONTACT.phone}`} value={CONTACT.phoneDisplay} />
            <ContactLine label={t.contact.write} href={`mailto:${CONTACT.email}`} value={CONTACT.email} />
            <ContactLine label={t.contact.wa} href={CONTACT.whatsapp} value="WhatsApp" />
          </div>

          <img
            src="/images/tetiana-portrait.jpg"
            alt={t.brand}
            className="mt-12 w-full h-72 object-cover object-top hidden lg:block"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="border border-gray-200 p-6 sm:p-10">
            <BookingForm />
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function ContactLine({ label, href, value }: { label: string; href: string; value: string }) {
  return (
    <a href={href} className="block group">
      <p className="text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">{label}</p>
      <p className="mt-1 text-lg text-[#191919] group-hover:opacity-70 transition-opacity duration-200">{value}</p>
    </a>
  );
}
