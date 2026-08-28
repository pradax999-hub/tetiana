import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { CONTACT } from "../i18n/dict";

export default function BookingForm({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: t.contact.services[0],
    time: t.contact.times[2],
    message: "",
  });

  useEffect(() => {
    setForm((f) => ({
      ...f,
      service: t.contact.services.includes(f.service) ? f.service : t.contact.services[0],
      time: t.contact.times.includes(f.time) ? f.time : t.contact.times[2],
    }));
  }, [t]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${t.nav.book}: ${form.name} — ${form.service}`);
    const body = encodeURIComponent(
      `${t.contact.name}: ${form.name}\n${t.contact.phone}: ${form.phone}\n${t.contact.email}: ${form.email}\n${t.contact.service}: ${form.service}\n${t.contact.time}: ${form.time}\n\n${form.message}`,
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-[#F4F3F3] px-6 sm:px-8 py-10 text-center">
        <p className="font-serif text-3xl tracking-tight text-[#191919]">{t.contact.sent}</p>
        <p className="mt-3 text-sm text-[#191919]/65 leading-relaxed">{t.contact.sentBody}</p>
        <a
          href={`mailto:${CONTACT.email}`}
          className="mt-6 inline-flex items-center gap-2 text-sm text-[#191919] underline underline-offset-4"
        >
          {CONTACT.email}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-5" : "space-y-6"}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field
          label={t.contact.name}
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          required
        />
        <Field
          label={t.contact.phone}
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
          type="tel"
          required
        />
        <Field
          label={t.contact.email}
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          type="email"
          required
        />
        <label className="block">
          <span className="block text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">
            {t.contact.service}
          </span>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-1.5 w-full py-2 text-sm text-[#191919] bg-transparent border-b border-gray-200 focus:border-[#191919] outline-none transition-colors duration-200"
          >
            {t.contact.services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="block text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">
          {t.contact.time}
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {t.contact.times.map((tm) => (
            <button
              type="button"
              key={tm}
              onClick={() => setForm({ ...form, time: tm })}
              className={`px-3 py-1.5 text-xs transition-colors duration-200 ${
                form.time === tm ? "bg-[#191919] text-white" : "bg-[#F4F3F3] text-[#191919]/70 hover:bg-[#eaeaea]"
              }`}
            >
              {tm}
            </button>
          ))}
        </div>
      </label>
      <label className="block">
        <span className="block text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">
          {t.contact.message}
        </span>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={4}
          placeholder={t.contact.placeholderMsg}
          className="mt-1.5 w-full py-2 text-sm text-[#191919] bg-transparent border-b border-gray-200 focus:border-[#191919] outline-none resize-none transition-colors duration-200 placeholder:text-[#191919]/30"
        />
      </label>
      <button
        type="submit"
        className="group inline-flex items-center gap-2 px-6 py-3 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200"
      >
        {t.contact.send}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
      </button>
      <p className="text-xs text-[#191919]/40 leading-relaxed">{t.contact.privacy}</p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full py-2 text-sm text-[#191919] bg-transparent border-b border-gray-200 focus:border-[#191919] outline-none transition-colors duration-200"
      />
    </label>
  );
}
