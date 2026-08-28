import Reveal from "../components/Reveal";
import BankComparison from "../components/mortgage/BankComparison";
import { useI18n } from "../i18n/LanguageContext";
import { useNavigate } from "react-router-dom";

export default function Banks() {
  const { t } = useI18n();
  const nav = useNavigate();
  const loan = 5_200_000;
  const months = 360;

  const onApply = (r: number) => {
    try {
      sessionStorage.setItem("tt-rate", String(r));
    } catch {
      /* ignore */
    }
    nav("/calculator");
  };

  return (
    <div className="page-enter pt-28 sm:pt-32 pb-20 md:pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">
            {t.banksPage.kicker}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tighter text-[#191919] font-normal max-w-3xl">
            {t.banksPage.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm md:text-base text-[#191919]/70 leading-relaxed">
            {t.banksPage.lead}
          </p>
        </Reveal>
        <div className="mt-12">
          <BankComparison onApplyRate={onApply} loan={loan} months={months} />
        </div>
      </div>
    </div>
  );
}
