import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Segmented, Note, Row } from "./ui";
import { annuityPayment, fmt } from "../../lib/mortgage";
import { CZECH_BANKS } from "../../data/banks";
import { useI18n } from "../../i18n/LanguageContext";

export default function BankComparison({
  onApplyRate,
  loan,
  months,
}: {
  onApplyRate: (rate: number) => void;
  loan: number;
  months: number;
}) {
  const { t, lang } = useI18n();
  const [kind, setKind] = useState<"all" | "market" | "green">("all");
  const [sort, setSort] = useState<"rate" | "payment">("rate");

  const rows = useMemo(() => {
    const filtered = CZECH_BANKS.filter((b) => (kind === "all" ? true : b.kind === kind));
    const withPayment = filtered.map((b) => ({
      b,
      payment: annuityPayment(loan, b.rate, months),
    }));
    withPayment.sort((a, c) => (sort === "rate" ? a.b.rate - c.b.rate : a.payment - c.payment));
    return withPayment;
  }, [kind, sort, loan, months]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <Segmented
          options={[
            { id: "all", label: t.banksPage.all },
            { id: "market", label: t.banksPage.market },
            { id: "green", label: t.banksPage.green },
          ]}
          value={kind}
          onChange={setKind}
        />
        <Segmented
          options={[
            { id: "rate", label: t.banksPage.byRate },
            { id: "payment", label: t.banksPage.byPay },
          ]}
          value={sort}
          onChange={setSort}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              {[
                t.banksPage.bank,
                t.banksPage.rate,
                t.banksPage.fix,
                t.banksPage.payment,
                t.banksPage.down,
                t.banksPage.ltv,
                t.banksPage.term,
                "",
              ].map((h, i) => (
                <th
                  key={i}
                  className="text-left py-3 pr-4 text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ b, payment }, i) => (
              <tr
                key={`${b.name}-${b.program}-${i}`}
                className="border-b border-gray-100 hover:bg-[#F4F3F3] transition-colors duration-200"
              >
                <td className="py-3.5 pr-4">
                  <div className="text-[#191919]">{b.name}</div>
                  <div className="text-xs text-[#191919]/45">{b.program}</div>
                  <div className="text-[11px] text-[#191919]/35 mt-0.5">{b.perks[lang]}</div>
                </td>
                <td className="py-3.5 pr-4 tabular-nums whitespace-nowrap text-[#191919]">{b.rateLabel}</td>
                <td className="py-3.5 pr-4 tabular-nums whitespace-nowrap text-[#191919]/70">
                  {b.rate3 ? `${b.rate3.toFixed(2)} / ${b.rate5.toFixed(2)} %` : `— / ${b.rate5.toFixed(2)} %`}
                </td>
                <td className="py-3.5 pr-4 tabular-nums whitespace-nowrap text-[#191919]/70">
                  {fmt(payment, lang)} Kč
                </td>
                <td className="py-3.5 pr-4 whitespace-nowrap text-[#191919]/70">{b.downLabel}</td>
                <td className="py-3.5 pr-4 whitespace-nowrap text-[#191919]/70">{b.ltv}</td>
                <td className="py-3.5 pr-4 whitespace-nowrap text-[#191919]/70">{b.term}</td>
                <td className="py-3.5">
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      onClick={() => onApplyRate(b.rate)}
                      className="whitespace-nowrap text-xs text-[#191919]/70 hover:text-[#191919] underline underline-offset-4 transition-colors duration-200"
                    >
                      {t.calc.applyRate}
                    </button>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-2 bg-[#191919] text-white text-xs rounded-lg hover:bg-[#191919]/90 transition-colors duration-200"
                    >
                      {t.calc.apply}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Row number="01" title={t.about.facts[1].t}>
          <p className="text-xs text-[#191919]/60 leading-relaxed">{t.about.facts[1].d}</p>
        </Row>
        <Row number="02" title={t.nav.calculator}>
          <p className="text-xs text-[#191919]/60 leading-relaxed">{t.calc.lead}</p>
        </Row>
        <Row number="03" title={t.nav.book}>
          <p className="text-xs text-[#191919]/60 leading-relaxed">{t.cta.lead}</p>
        </Row>
      </div>

      <div className="mt-5">
        <Note>{t.banksPage.note}</Note>
      </div>
    </div>
  );
}
