import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import { useI18n } from "../i18n/LanguageContext";

const IMGS = {
  hypoteka: "https://images.pexels.com/photos/8146149/pexels-photo-8146149.jpeg?auto=compress&cs=tinysrgb&w=1600",
  najem: "https://images.pexels.com/photos/8730048/pexels-photo-8730048.jpeg?auto=compress&cs=tinysrgb&w=1600",
  pojisteni: "https://images.pexels.com/photos/7736032/pexels-photo-7736032.jpeg?auto=compress&cs=tinysrgb&w=1600",
  prague: "https://images.pexels.com/photos/34994033/pexels-photo-34994033.jpeg?auto=compress&cs=tinysrgb&w=1600",
};

export default function Services() {
  const { t } = useI18n();
  const { id } = useParams();
  useEffect(() => {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  }, [id]);
  const blocks = [
    {
      id: "hypoteka",
      n: "01",
      img: IMGS.hypoteka,
      title: t.services.mortgage.title,
      body: t.services.mortgage.body,
      more: t.services.mortgage.more,
      to: "/calculator",
    },
    {
      id: "najem",
      n: "02",
      img: IMGS.najem,
      title: t.services.rent.title,
      body: t.services.rent.body,
      more: t.services.rent.more,
      to: "/contact",
    },
    {
      id: "pojisteni",
      n: "03",
      img: IMGS.pojisteni,
      title: t.services.insurance.title,
      body: t.services.insurance.body,
      more: t.services.insurance.more,
      to: "/contact",
    },
  ];

  return (
    <div className="page-enter pt-28 sm:pt-32 pb-20 md:pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.services.kicker}</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.08] tracking-tighter text-[#191919] font-normal max-w-3xl">
            {t.services.title}
          </h1>
          <p className="mt-6 max-w-xl text-sm md:text-base text-[#191919]/70 leading-relaxed">{t.services.lead}</p>
        </Reveal>

        <div className="mt-16 space-y-20 md:space-y-28">
          {blocks.map((b, i) => (
            <section id={b.id} key={b.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <Reveal variant={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                <div className="img-zoom">
                  <img src={b.img} alt="" className="w-full h-[380px] sm:h-[460px] object-cover" />
                </div>
              </Reveal>
              <Reveal variant={i % 2 ? "left" : "right"} delay={80}>
                <p className="text-sm">
                  <span className="text-[#191919]/40">{b.n}</span>
                  <span className="mx-2 text-[#191919]/30">/</span>
                  <span className="font-medium">{b.title}</span>
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl tracking-tight text-[#191919]">{b.title}</h2>
                <p className="mt-5 text-sm md:text-[15px] text-[#191919]/70 leading-relaxed">{b.body}</p>
                <Link
                  to={b.to}
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#191919]"
                >
                  {b.more}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </Reveal>
            </section>
          ))}
        </div>

        <Reveal>
          <div className="mt-24 relative overflow-hidden">
            <img src={IMGS.prague} alt="" className="w-full h-72 sm:h-96 object-cover" />
            <div className="absolute inset-0 bg-[#191919]/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 className="font-serif text-3xl sm:text-5xl text-white tracking-tight">{t.cta.title}</h2>
              <p className="mt-4 text-white/80 text-sm max-w-md">{t.cta.lead}</p>
              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-2 px-6 py-3 bg-white text-[#191919] text-sm font-medium rounded-lg hover:bg-white/90 transition-colors duration-200"
              >
                {t.cta.button}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
