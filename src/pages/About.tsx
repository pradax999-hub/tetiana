import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import { useI18n } from "../i18n/LanguageContext";
import { CONTACT } from "../i18n/dict";

export default function About() {
  const { t } = useI18n();
  return (
    <div className="page-enter pt-28 sm:pt-32 pb-20 md:pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.about.kicker}</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.08] tracking-tighter text-[#191919] font-normal max-w-3xl">
            {t.about.title}
          </h1>
          <p className="mt-4 text-sm text-[#191919]/50">
            {t.about.age} · {t.about.exp} · {t.about.city}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <Reveal variant="left">
            <div className="relative">
              <img
                src="/images/tetiana.jpg"
                alt={t.brand}
                className="w-full h-[640px] object-cover object-[center_18%]"
              />
              <div className="mt-4 flex gap-6 text-sm text-[#191919]/70">
                <a href={`tel:${CONTACT.phone}`} className="hover:text-[#191919] transition-colors duration-200">
                  {CONTACT.phoneDisplay}
                </a>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-[#191919] transition-colors duration-200">
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-sm md:text-[17px] text-[#191919]/75 leading-relaxed">{t.about.p1}</p>
              <p className="mt-5 text-sm md:text-[17px] text-[#191919]/75 leading-relaxed">{t.about.p2}</p>
              <p className="mt-5 text-sm md:text-[17px] text-[#191919]/75 leading-relaxed">{t.about.p3}</p>
            </Reveal>
            <blockquote className="mt-10 border-l-2 border-[#191919] pl-6 font-serif text-2xl md:text-3xl leading-snug tracking-tight text-[#191919]">
              {t.about.quote}
            </blockquote>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.about.facts.map((f, i) => (
                <Reveal key={f.n} delay={i * 70}>
                  <div className="bg-[#F4F3F3] hover:bg-[#eaeaea] transition-colors duration-200 px-5 py-5 h-full">
                    <p className="text-sm">
                      <span className="text-[#191919]/40">{f.n}</span>
                      <span className="mx-2 text-[#191919]/30">/</span>
                      <span className="font-medium">{f.t}</span>
                    </p>
                    <p className="mt-3 text-sm text-[#191919]/65 leading-relaxed">{f.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={160}>
              <Link
                to="/contact"
                className="group mt-10 inline-flex items-center gap-2 px-6 py-3 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200"
              >
                {t.nav.book}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
