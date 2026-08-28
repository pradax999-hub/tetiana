import { useEffect, useMemo, useState } from "react";
import {
  buildSchedule,
  byYear,
  fmt,
  fmt2,
  plural,
  requiredIncome,
  totalsOf,
} from "../../lib/mortgage";
import { Field, Note, SectionLabel, Segmented, Slider, Stat, Tabs } from "./ui";
import PayoffChart from "./PayoffChart";
import BankComparison from "./BankComparison";
import {
  ComparePanel,
  EarlyRepaymentPanel,
  IncomePanel,
  RentVsBuyPanel,
  ScenariosPanel,
} from "./panels";
import { useI18n } from "../../i18n/LanguageContext";

export default function MortgageCalculator() {
  const { t, lang } = useI18n();
  const yw = t.calc.yearWord as [string, string, string];

  const [price, setPrice] = useState(6_500_000);
  const [downPct, setDownPct] = useState(20);
  const [ratePct, setRatePct] = useState(() => {
    try {
      const s = sessionStorage.getItem("tt-rate");
      if (s) {
        const n = Number(s);
        if (n > 0 && n < 20) return n;
      }
    } catch {
      /* ignore */
    }
    return 4.69;
  });
  const [years, setYears] = useState(30);
  const [insuranceYear, setInsuranceYear] = useState(8_000);
  const [bankFee, setBankFee] = useState(0);
  const [extraCosts, setExtraCosts] = useState(35_000);
  const [showExtras, setShowExtras] = useState(false);
  const [tab, setTab] = useState("schedule");
  const [scheduleMode, setScheduleMode] = useState<"year" | "month">("year");

  useEffect(() => {
    try {
      sessionStorage.setItem("tt-rate", String(ratePct));
    } catch {
      /* ignore */
    }
  }, [ratePct]);

  const months = years * 12;
  const down = (price * downPct) / 100;
  const loan = Math.max(price - down, 0);

  const rows = useMemo(() => buildSchedule({ principal: loan, ratePct, months }), [loan, ratePct, months]);
  const totals = useMemo(() => totalsOf(rows, yw), [rows, yw]);
  const yearsAgg = useMemo(() => byYear(rows), [rows]);
  const insuranceTotal = (insuranceYear / 12) * months;
  const neededIncome = requiredIncome(totals.monthly, 0.4, 0);
  const fullCost = price + totals.totalInterest + insuranceTotal + bankFee + extraCosts;

  const base = { price, downPct, ratePct, months, loan, down, baseRows: rows, baseTotals: totals };

  const tabs = [
    { id: "schedule", label: t.calc.tabs.schedule },
    { id: "early", label: t.calc.tabs.early },
    { id: "compare", label: t.calc.tabs.compare },
    { id: "banks", label: t.calc.tabs.banks },
    { id: "rent", label: t.calc.tabs.rent },
    { id: "income", label: t.calc.tabs.income },
    { id: "scenarios", label: t.calc.tabs.scenarios },
  ];

  return (
    <div>
      <div className="max-w-3xl">
        <SectionLabel>{t.calc.kicker}</SectionLabel>
        <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-[1.08] tracking-tight text-[#191919]">
          {t.calc.title}
        </h1>
        <p className="mt-5 text-sm md:text-base text-[#191919]/70 leading-relaxed max-w-xl">{t.calc.lead}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 lg:gap-14">
        <div className="lg:sticky lg:top-24 self-start">
          <div className="bg-[#F4F3F3] px-5 sm:px-7 py-6 sm:py-8 space-y-7">
            <Slider
              label={t.calc.price}
              value={price}
              min={1_000_000}
              max={30_000_000}
              step={50_000}
              onChange={setPrice}
              display={`${fmt(price, lang)} Kč`}
            />
            <Slider
              label={t.calc.down}
              value={downPct}
              min={10}
              max={80}
              step={1}
              onChange={setDownPct}
              display={`${downPct}% · ${fmt(down, lang)} Kč`}
            />
            <Slider
              label={t.calc.rate}
              value={ratePct}
              min={2}
              max={12}
              step={0.01}
              onChange={setRatePct}
              display={`${fmt2(ratePct, lang)}%`}
            />
            <Slider
              label={t.calc.term}
              value={years}
              min={5}
              max={30}
              step={1}
              onChange={setYears}
              display={`${years} ${plural(years, yw)}`}
            />

            <div className="h-px bg-[#191919]/10 w-full" />

            <div>
              <button
                onClick={() => setShowExtras((s) => !s)}
                className="flex items-center justify-between w-full text-sm text-[#191919] transition-colors duration-200 hover:text-[#191919]/70"
              >
                <span className="font-medium">{t.calc.extras}</span>
                <span className="text-[#191919]/40 text-xs">{showExtras ? t.calc.hide : t.calc.show}</span>
              </button>
              {showExtras && (
                <div className="mt-5 space-y-5">
                  <Field label={t.calc.insurance} value={insuranceYear} min={0} max={80_000} step={500} onChange={setInsuranceYear} />
                  <Field label={t.calc.bankFee} value={bankFee} min={0} max={50_000} step={500} onChange={setBankFee} />
                  <Field label={t.calc.extraCosts} value={extraCosts} min={0} max={200_000} step={1_000} onChange={setExtraCosts} />
                  <Note>{t.calc.extrasNote}</Note>
                </div>
              )}
            </div>

            <div className="h-px bg-[#191919]/10 w-full" />

            <div className="space-y-2">
              <Line label={t.calc.loan} value={`${fmt(loan, lang)} Kč`} />
              <Line label={t.calc.downAmt} value={`${fmt(down, lang)} Kč`} />
              <Line label={t.calc.needNow} value={`${fmt(down + extraCosts + bankFee, lang)} Kč`} />
              <Line label={t.calc.fullCost} value={`${fmt(fullCost, lang)} Kč`} />
            </div>
            <Note>{t.calc.note}</Note>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7">
            <Stat
              label={t.calc.monthly}
              value={`${fmt(totals.monthly, lang)} Kč`}
              sub={`${t.calc.plusIns} ${fmt(insuranceYear / 12, lang)} Kč`}
              big
            />
            <Stat
              label={t.calc.overpay}
              value={`${fmt(totals.totalInterest, lang)} Kč`}
              sub={`${fmt2(totals.overpaymentPct, lang)}% ${t.calc.ofLoan}`}
            />
            <Stat
              label={t.calc.totalPaid}
              value={`${fmt(totals.totalPaid, lang)} Kč`}
              sub={`${t.calc.termLabel} ${totals.yearsLabel}`}
            />
            <Stat
              label={t.calc.afterYear}
              value={`${fmt(yearsAgg[0]?.balance ?? 0, lang)} Kč`}
              sub={`${t.calc.firstYearShare} ${fmt2(yearsAgg[0]?.interestShare ?? 0, lang)}%`}
            />
            <Stat label={t.calc.needIncome} value={`${fmt(neededIncome, lang)} Kč`} sub={t.calc.dsti} />
            <Stat
              label={t.calc.realCost}
              value={`${fmt(price + totals.totalInterest, lang)} Kč`}
              sub={`${t.calc.pricePlus} ${fmt(totals.totalInterest, lang)} Kč`}
            />
          </div>

          <div className="mt-12 border border-gray-200 p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <div>
                <SectionLabel>{t.calc.chartKicker}</SectionLabel>
                <h3 className="mt-2 text-xl sm:text-2xl font-serif tracking-tight text-[#191919]">
                  {t.calc.chartTitle}
                </h3>
              </div>
              <p className="text-xs text-[#191919]/45">
                {fmt(loan, lang)} Kč · {fmt(totals.totalInterest, lang)} Kč
              </p>
            </div>
            {yearsAgg.length > 0 ? (
              <PayoffChart years={yearsAgg} />
            ) : (
              <p className="text-sm text-[#191919]/50">{t.calc.empty}</p>
            )}
          </div>

          <div className="mt-12">
            <Tabs tabs={tabs} active={tab} onChange={setTab} />
            <div className="pt-7">
              {tab === "schedule" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <Segmented
                      options={[
                        { id: "year", label: t.calc.byYear },
                        { id: "month", label: t.calc.byMonth },
                      ]}
                      value={scheduleMode}
                      onChange={setScheduleMode}
                    />
                  </div>
                  <div className="overflow-auto max-h-[560px]">
                    <table className="w-full min-w-[620px] text-sm">
                      <thead className="sticky top-0 bg-white">
                        <tr className="border-b border-gray-200">
                          {(scheduleMode === "year"
                            ? [t.calc.year, t.calc.payment, t.calc.interest, t.calc.principal, t.calc.share, t.calc.leftover]
                            : [t.calc.month, t.calc.payment, t.calc.interest, t.calc.principal, t.calc.afterYear]
                          ).map((h) => (
                            <th
                              key={h}
                              className="text-right py-3 pr-4 first:text-left text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium whitespace-nowrap"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {scheduleMode === "year"
                          ? yearsAgg.map((y) => (
                              <tr
                                key={y.year}
                                className="border-b border-gray-100 hover:bg-[#F4F3F3] transition-colors duration-200"
                              >
                                <td className="py-2.5 pr-4 tabular-nums">{y.year}</td>
                                <td className="py-2.5 pr-4 tabular-nums text-right">{fmt(y.payment, lang)}</td>
                                <td className="py-2.5 pr-4 tabular-nums text-right text-[#191919]/70">
                                  {fmt(y.interest, lang)}
                                </td>
                                <td className="py-2.5 pr-4 tabular-nums text-right text-[#191919]/70">
                                  {fmt(y.principal, lang)}
                                </td>
                                <td className="py-2.5 pr-4 tabular-nums text-right text-[#191919]/50">
                                  {fmt2(y.interestShare, lang)}%
                                </td>
                                <td className="py-2.5 tabular-nums text-right">{fmt(y.balance, lang)}</td>
                              </tr>
                            ))
                          : rows.map((r) => (
                              <tr
                                key={r.month}
                                className="border-b border-gray-100 hover:bg-[#F4F3F3] transition-colors duration-200"
                              >
                                <td className="py-2 pr-4 tabular-nums text-[#191919]/60">{r.month}</td>
                                <td className="py-2 pr-4 tabular-nums text-right">{fmt(r.payment, lang)}</td>
                                <td className="py-2 pr-4 tabular-nums text-right text-[#191919]/70">
                                  {fmt(r.interest, lang)}
                                </td>
                                <td className="py-2 pr-4 tabular-nums text-right text-[#191919]/70">
                                  {fmt(r.principal, lang)}
                                </td>
                                <td className="py-2 tabular-nums text-right">{fmt(r.balance, lang)}</td>
                              </tr>
                            ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6">
                    <Note>{t.calc.note}</Note>
                  </div>
                </div>
              )}
              {tab === "early" && <EarlyRepaymentPanel {...base} />}
              {tab === "compare" && <ComparePanel {...base} />}
              {tab === "banks" && (
                <BankComparison onApplyRate={(r) => setRatePct(Number(r.toFixed(2)))} loan={loan} months={months} />
              )}
              {tab === "rent" && <RentVsBuyPanel {...base} />}
              {tab === "income" && <IncomePanel {...base} />}
              {tab === "scenarios" && <ScenariosPanel {...base} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-xs text-[#191919]/55">{label}</span>
      <span className="text-sm text-[#191919] tabular-nums">{value}</span>
    </div>
  );
}
