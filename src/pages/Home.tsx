import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BoomerangVideoBg from "../components/BoomerangVideoBg";
import Reveal from "../components/Reveal";
import BookingForm from "../components/BookingForm";
import { useI18n } from "../i18n/LanguageContext";
import { CONTACT } from "../i18n/dict";
import { CZECH_BANKS } from "../data/banks";

const IMG = {
  apartment: "https://images.pexels.com/photos/8146149/pexels-photo-8146149.jpeg?auto=compress&cs=tinysrgb&w=1600",
  prague: "https://images.pexels.com/photos/10620920/pexels-photo-10620920.jpeg?auto=compress&cs=tinysrgb&w=1600",
  keys: "https://images.pexels.com/photos/8730048/pexels-photo-8730048.jpeg?auto=compress&cs=tinysrgb&w=1600",
  insurance: "https://images.pexels.com/photos/7736032/pexels-photo-7736032.jpeg?auto=compress&cs=tinysrgb&w=1600",
};

export default function Home() {
  const { t } = useI18n();
  const services = [
    { to: "/services/hypoteka", img: IMG.apartment, n: "01", ...t.services.mortgage },
    { to: "/services/najem", img: IMG.keys, n: "02", ...t.services.rent },
    { to: "/services/pojisteni", img: IMG.insurance, n: "03", ...t.services.insurance },
  ];

  return (
    <div className="page-enter">
      <section className="relative flex flex-col items-center overflow-hidden min-h-screen">
        <BoomerangVideoBg />
        <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.45)_40%,rgba(255,255,255,0.12)_72%)]" />

        <div className="relative z-10 w-full max-w-[1280px] px-5 sm:px-8 md:px-12 pt-28 sm:pt-32 md:pt-40 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-end">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.22em] text-[#191919]/55 font-medium"
              style={{ animation: "fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              {t.hero.kicker}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-7xl lg:text-[5.4rem] leading-[1.08] tracking-tighter text-[#191919] font-normal">
              <span className="hero-line">
                <span>{t.hero.t1}</span>
              </span>
              <span className="hero-line">
                <span style={{ animationDelay: "0.12s" }}>{t.hero.t2}</span>
              </span>
            </h1>
            <p
              className="mt-6 max-w-md text-sm md:text-base text-[#191919]/70 leading-relaxed"
              style={{ animation: "fadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.2s both" }}
            >
              {t.hero.sub}
            </p>
            <div
              className="mt-8 flex flex-wrap items-center gap-3"
              style={{ animation: "fadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.32s both" }}
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200"
              >
                {t.hero.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
              <Link
                to="/calculator"
                className="px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-medium text-[#191919] border border-[#191919]/20 rounded-lg hover:border-[#191919] transition-colors duration-200"
              >
                {t.hero.secondary}
              </Link>
            </div>
          </div>

          <div
            className="relative"
            style={{ animation: "rise 1.15s cubic-bezier(0.22,1,0.36,1) 0.2s both" }}
          >
            <div className="relative overflow-hidden img-zoom shadow-sm">
              <img
                src="/images/tetiana.jpg"
                alt={t.brand}
                className="w-full h-[52vh] sm:h-[58vh] lg:h-[62vh] object-cover object-[center_20%] img-ken"
              />
            </div>
            <div className="absolute -bottom-4 left-4 right-4 sm:left-auto sm:-left-8 sm:right-auto sm:bottom-8 bg-white/95 backdrop-blur-sm border border-gray-200 px-5 py-4 shadow-sm max-w-xs">
              <p className="font-serif text-xl tracking-tight text-[#191919]">{t.brand}</p>
              <p className="mt-1 text-xs text-[#191919]/55">{t.role}</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-auto w-full max-w-5xl px-4 sm:px-6 pt-16">
          <div className="bg-white/90 backdrop-blur-sm border border-gray-200 border-b-0 pt-8 sm:pt-10 px-5 sm:px-8 md:px-10 pb-0 shadow-sm">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pb-6 sm:pb-8">
              {[
                { v: t.hero.years, l: t.hero.yearsLabel },
                { v: t.hero.langs, l: t.hero.langsLabel },
                { v: t.hero.clients, l: t.hero.clientsLabel },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-serif text-3xl sm:text-4xl tracking-tight text-[#191919]">{s.v}</p>
                  <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#191919]/45">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
            <div className="h-px bg-gray-200 w-full" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              {services.map((s) => (
                <Link
                  key={s.n}
                  to={s.to}
                  className="group bg-[#F4F3F3] hover:bg-[#eaeaea] transition-all duration-200 cursor-pointer px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between"
                >
                  <span className="text-sm text-[#191919]">
                    <span className="text-[#191919]/40">{s.n}</span>
                    <span className="mx-2 text-[#191919]/30">/</span>
                    <span className="font-medium">{s.title}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all duration-200" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">
              {t.services.kicker}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-[1.08] tracking-tight text-[#191919] max-w-2xl">
              {t.services.title}
            </h2>
            <p className="mt-5 max-w-xl text-sm md:text-base text-[#191919]/70 leading-relaxed">
              {t.services.lead}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-3">
            {services.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <Link to={s.to} className="group block card-lift bg-[#F4F3F3] h-full">
                  <div className="img-zoom h-52 sm:h-60">
                    <img src={s.img} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="px-5 sm:px-6 py-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">
                        <span className="text-[#191919]/40">{s.n}</span>
                        <span className="mx-2 text-[#191919]/30">/</span>
                        <span className="font-medium">{s.title}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all duration-200" />
                    </div>
                    <p className="mt-3 text-sm text-[#191919]/65 leading-relaxed">{s.body}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#191919]/45">{s.more}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 pb-20 md:pb-28">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <Reveal variant="left">
            <div className="relative">
              <img
                src="/images/tetiana-portrait.jpg"
                alt={t.brand}
                className="w-full h-[520px] object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm px-6 py-5">
                <p className="font-serif text-2xl tracking-tight">{t.about.title}</p>
                <p className="mt-1 text-sm text-[#191919]/55">
                  {t.about.age} · {t.about.exp} · {t.about.city}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">
              {t.about.kicker}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-[1.08] tracking-tight text-[#191919]">
              {t.about.title}
            </h2>
            <p className="mt-6 text-sm md:text-[15px] text-[#191919]/70 leading-relaxed">{t.about.p1}</p>
            <p className="mt-4 text-sm md:text-[15px] text-[#191919]/70 leading-relaxed">{t.about.p2}</p>
            <blockquote className="mt-8 border-l-2 border-[#191919] pl-5 font-serif text-xl md:text-2xl leading-snug tracking-tight text-[#191919]">
              {t.about.quote}
            </blockquote>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#191919]"
            >
              {t.nav.about}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F4F3F3] py-16 overflow-hidden">
        <p className="text-center text-[11px] uppercase tracking-[0.2em] text-[#191919]/45 font-medium mb-8">
          {t.banksPage.kicker}
        </p>
        <div className="flex overflow-hidden">
          <div className="marquee-track flex gap-12 whitespace-nowrap px-8">
            {[...CZECH_BANKS, ...CZECH_BANKS].map((b, i) => (
              <span key={`${b.name}-${i}`} className="text-sm text-[#191919]/70">
                <span className="font-medium text-[#191919]">{b.name}</span>
                <span className="mx-3 text-[#191919]/25">/</span>
                {b.rateLabel}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.how.kicker}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-[1.08] tracking-tight text-[#191919]">
              {t.how.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {t.how.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="bg-[#F4F3F3] hover:bg-[#eaeaea] transition-colors duration-200 px-5 py-6 h-full card-lift">
                  <p className="text-sm">
                    <span className="text-[#191919]/40">{s.n}</span>
                    <span className="mx-2 text-[#191919]/30">/</span>
                    <span className="font-medium">{s.t}</span>
                  </p>
                  <p className="mt-3 text-sm text-[#191919]/65 leading-relaxed">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 pb-20 md:pb-28">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.cta.kicker}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-[1.08] tracking-tight text-[#191919]">
              {t.cta.title}
            </h2>
            <p className="mt-5 text-sm md:text-base text-[#191919]/70 leading-relaxed max-w-md">{t.cta.lead}</p>
            <div className="mt-8 space-y-2 text-sm">
              <a
                href={`tel:${CONTACT.phone}`}
                className="block text-[#191919] hover:opacity-70 transition-opacity duration-200"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="block text-[#191919]/70 hover:text-[#191919] transition-colors duration-200"
              >
                {CONTACT.email}
              </a>
            </div>
            <img src={IMG.prague} alt="" className="mt-10 w-full h-56 object-cover hidden lg:block" />
          </Reveal>
          <Reveal delay={120}>
            <div className="border border-gray-200 p-6 sm:p-8">
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
