import { useMemo, useState, type ReactNode } from "react";
import {
  annuityPayment,
  buildSchedule,
  byYear,
  fmt,
  fmt2,
  maxLoan,
  monthsToSave,
  plural,
  rentProjection,
  requiredIncome,
  taxDeduction,
  totalsOf,
  type ScheduleRow,
  type Totals,
} from "../../lib/mortgage";
import { Field, Note, Row, Segmented, Slider } from "./ui";
import { interpolate } from "../../i18n/dict";
import { useI18n } from "../../i18n/LanguageContext";

export interface BaseInputs {
  price: number;
  downPct: number;
  ratePct: number;
  months: number;
  loan: number;
  down: number;
  baseRows: ScheduleRow[];
  baseTotals: Totals;
}

function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border-t border-gray-200 pt-3">
      <p className="text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">{label}</p>
      <p className="mt-1 font-serif text-2xl tracking-tight text-[#191919] tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-[#191919]/50">{sub}</p>}
    </div>
  );
}

function Diff({
  label,
  a,
  b,
  unit = " Kč",
  lang,
}: {
  label: string;
  a: number;
  b: number;
  unit?: string;
  lang: "cs" | "uk" | "en";
}) {
  const d = b - a;
  const good = d < 0;
  return (
    <div className="flex items-baseline justify-between py-2 border-b border-gray-100 last:border-0 gap-3">
      <span className="text-sm text-[#191919]/60">{label}</span>
      <span className="text-sm tabular-nums text-right">
        <span className="text-[#191919]/45 line-through mr-2">
          {fmt(a, lang)}
          {unit}
        </span>
        <b className="text-[#191919]">
          {fmt(b, lang)}
          {unit}
        </b>
        {Math.abs(d) > 1 && (
          <span className={`ml-2 text-xs ${good ? "text-emerald-700" : "text-[#191919]/50"}`}>
            {d > 0 ? "+" : "−"}
            {fmt(Math.abs(d), lang)}
            {unit}
          </span>
        )}
      </span>
    </div>
  );
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pt-5 first:pt-0">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium mb-3">{title}</p>
      {children}
    </div>
  );
}

export function EarlyRepaymentPanel(b: BaseInputs) {
  const { t, lang } = useI18n();
  const yw = t.calc.yearWord as [string, string, string];
  const [mode, setMode] = useState<"term" | "payment">("term");
  const [extra, setExtra] = useState(3000);
  const [extraFrom, setExtraFrom] = useState(1);
  const [lumpAmount, setLumpAmount] = useState(200000);
  const [lumpMonth, setLumpMonth] = useState(12);
  const [holidaysCount, setHolidaysCount] = useState(0);
  const [holidayStart, setHolidayStart] = useState(12);

  const holidays = useMemo(
    () => Array.from({ length: holidaysCount }, (_, i) => holidayStart + i),
    [holidaysCount, holidayStart],
  );

  const rows = useMemo(
    () =>
      buildSchedule({
        principal: b.loan,
        ratePct: b.ratePct,
        months: b.months,
        extraMonthly: extra,
        extraFromMonth: extraFrom,
        lump: lumpAmount > 0 ? { month: lumpMonth, amount: lumpAmount, mode } : undefined,
        holidays,
      }),
    [b.loan, b.ratePct, b.months, extra, extraFrom, lumpAmount, lumpMonth, mode, holidays],
  );
  const tot = totalsOf(rows, yw);
  const saved = b.baseTotals.totalInterest - tot.totalInterest;
  const monthsSaved = b.baseTotals.months - tot.months;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-14">
      <div className="space-y-6">
        <Sub title={t.early.strategy}>
          <Segmented
            options={[
              { id: "term", label: t.early.shorten },
              { id: "payment", label: t.early.lowerPay },
            ]}
            value={mode}
            onChange={setMode}
          />
          <p className="mt-3 text-xs text-[#191919]/50 leading-relaxed">
            {mode === "term" ? t.early.shortenHint : t.early.lowerHint}
          </p>
        </Sub>
        <Slider
          label={t.early.extra}
          value={extra}
          min={0}
          max={50000}
          step={500}
          onChange={setExtra}
          display={`${fmt(extra, lang)} Kč`}
        />
        <Field label={t.early.fromMonth} value={extraFrom} min={1} max={b.months} onChange={setExtraFrom} />
        <Slider
          label={t.early.lump}
          value={lumpAmount}
          min={0}
          max={1500000}
          step={25000}
          onChange={setLumpAmount}
          display={`${fmt(lumpAmount, lang)} Kč`}
        />
        <Field label={t.early.lumpMonth} value={lumpMonth} min={1} max={b.months} onChange={setLumpMonth} />
        <div className="grid grid-cols-2 gap-4">
          <Field label={t.early.holidays} value={holidaysCount} min={0} max={6} onChange={setHolidaysCount} />
          <Field label={t.early.holidayStart} value={holidayStart} min={1} max={b.months} onChange={setHolidayStart} />
        </div>
        <Note>{t.early.holidayNote}</Note>
      </div>

      <div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <Metric label={t.early.newPay} value={`${fmt(tot.monthly, lang)} Kč`} sub={t.early.firstMonth} />
          <Metric
            label={t.early.term}
            value={tot.yearsLabel}
            sub={monthsSaved > 0 ? `−${monthsSaved}` : undefined}
          />
          <Metric
            label={t.early.overpay}
            value={`${fmt(tot.totalInterest, lang)} Kč`}
            sub={`${fmt2(tot.overpaymentPct, lang)}% ${t.early.ofBody}`}
          />
          <Metric
            label={t.early.saved}
            value={`${fmt(saved, lang)} Kč`}
            sub={saved > 0 ? `−${fmt2((saved / Math.max(b.baseTotals.totalInterest, 1)) * 100, lang)}%` : t.early.noSave}
          />
        </div>
        <div className="mt-7 bg-[#F4F3F3] px-5 sm:px-7 py-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium mb-2">
            {t.early.beforeAfter}
          </p>
          <Diff label={t.early.monthly} a={b.baseTotals.monthly} b={tot.monthly} lang={lang} />
          <Diff label={t.early.interest} a={b.baseTotals.totalInterest} b={tot.totalInterest} lang={lang} />
          <Diff label={t.early.total} a={b.baseTotals.totalPaid} b={tot.totalPaid} lang={lang} />
          <Diff label={t.early.months} a={b.baseTotals.months} b={tot.months} unit="" lang={lang} />
        </div>
        <div className="mt-6">
          <Note>{t.early.note}</Note>
        </div>
      </div>
    </div>
  );
}

export function ComparePanel(b: BaseInputs) {
  const { t, lang } = useI18n();
  const yw = t.calc.yearWord as [string, string, string];
  const [rateB, setRateB] = useState(Math.max(b.ratePct - 0.5, 2));
  const [monthsB, setMonthsB] = useState(Math.max(Math.round(b.months / 12) - 5, 5) * 12);
  const [floatDelta, setFloatDelta] = useState(1.5);
  const [floatYear, setFloatYear] = useState(5);

  const tb = useMemo(
    () => totalsOf(buildSchedule({ principal: b.loan, ratePct: rateB, months: monthsB }), yw),
    [b.loan, rateB, monthsB, yw],
  );
  const tf = useMemo(
    () =>
      totalsOf(
        buildSchedule({
          principal: b.loan,
          ratePct: b.ratePct,
          months: b.months,
          rateChanges: [{ month: floatYear * 12 + 1, ratePct: b.ratePct + floatDelta }],
        }),
        yw,
      ),
    [b.loan, b.ratePct, b.months, floatYear, floatDelta, yw],
  );
  const floatRow = useMemo(
    () =>
      buildSchedule({
        principal: b.loan,
        ratePct: b.ratePct,
        months: b.months,
        rateChanges: [{ month: floatYear * 12 + 1, ratePct: b.ratePct + floatDelta }],
      }).find((r) => r.month === floatYear * 12 + 1),
    [b.loan, b.ratePct, b.months, floatYear, floatDelta],
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-14">
      <div className="space-y-6">
        <Sub title={t.compare.second}>
          <Slider
            label={t.compare.rate}
            value={rateB}
            min={2}
            max={12}
            step={0.05}
            onChange={setRateB}
            display={`${fmt2(rateB, lang)}%`}
          />
          <div className="mt-6">
            <Slider
              label={t.compare.term}
              value={Math.round(monthsB / 12)}
              min={5}
              max={30}
              step={1}
              onChange={(v) => setMonthsB(v * 12)}
              display={`${Math.round(monthsB / 12)} ${plural(Math.round(monthsB / 12), yw)}`}
            />
          </div>
        </Sub>
        <Sub title={t.compare.floating}>
          <Slider
            label={t.compare.after}
            value={floatDelta}
            min={0}
            max={5}
            step={0.1}
            onChange={setFloatDelta}
            display={`+${fmt2(floatDelta, lang)}%`}
          />
          <div className="mt-6">
            <Slider
              label={t.compare.review}
              value={floatYear}
              min={1}
              max={Math.max(Math.floor(b.months / 12) - 1, 1)}
              step={1}
              onChange={setFloatYear}
              display={`${floatYear}`}
            />
          </div>
          <Note>{t.compare.floatNote}</Note>
        </Sub>
      </div>
      <div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                {[t.compare.param, t.compare.a, t.compare.b, t.compare.float].map((h) => (
                  <th
                    key={h}
                    className="text-right first:text-left py-3 px-3 first:pl-0 last:pr-0 text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <CmpRow
                label={t.compare.rate}
                a={`${fmt2(b.ratePct, lang)}%`}
                bb={`${fmt2(rateB, lang)}%`}
                c={`${fmt2(b.ratePct, lang)}% → ${fmt2(b.ratePct + floatDelta, lang)}%`}
              />
              <CmpRow
                label={t.compare.term}
                a={`${Math.round(b.months / 12)}`}
                bb={`${Math.round(monthsB / 12)}`}
                c={b.baseTotals.yearsLabel}
              />
              <CmpRow
                label={t.compare.payment}
                a={`${fmt(b.baseTotals.monthly, lang)} Kč`}
                bb={`${fmt(tb.monthly, lang)} Kč`}
                c={`${fmt(b.baseTotals.monthly, lang)} → ${fmt(floatRow?.payment ?? 0, lang)} Kč`}
              />
              <CmpRow
                label={t.compare.overpay}
                a={`${fmt(b.baseTotals.totalInterest, lang)} Kč`}
                bb={`${fmt(tb.totalInterest, lang)} Kč`}
                c={`${fmt(tf.totalInterest, lang)} Kč`}
              />
              <CmpRow
                label={t.compare.total}
                a={`${fmt(b.baseTotals.totalPaid, lang)} Kč`}
                bb={`${fmt(tb.totalPaid, lang)} Kč`}
                c={`${fmt(tf.totalPaid, lang)} Kč`}
              />
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Row number="01" title={t.compare.fixTitle}>
            <p className="text-xs text-[#191919]/60 leading-relaxed">{t.compare.fixBody}</p>
          </Row>
          <Row number="02" title={t.compare.floatTitle}>
            <p className="text-xs text-[#191919]/60 leading-relaxed">{t.compare.floatBody}</p>
          </Row>
          <Row number="03" title={t.compare.shortTitle}>
            <p className="text-xs text-[#191919]/60 leading-relaxed">{t.compare.shortBody}</p>
          </Row>
        </div>
      </div>
    </div>
  );
}

function CmpRow({ label, a, bb, c }: { label: string; a: string; bb: string; c: string }) {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-3 pr-4 text-[#191919]/60">{label}</td>
      <td className="py-3 px-3 text-right tabular-nums text-[#191919]">{a}</td>
      <td className="py-3 px-3 text-right tabular-nums text-[#191919]/70">{bb}</td>
      <td className="py-3 pl-3 text-right tabular-nums text-[#191919]/70">{c}</td>
    </tr>
  );
}

export function RentVsBuyPanel(b: BaseInputs) {
  const { t, lang } = useI18n();
  const yw = t.calc.yearWord as [string, string, string];
  const [rent, setRent] = useState(22000);
  const [rentGrowth, setRentGrowth] = useState(5);
  const [horizon, setHorizon] = useState(10);
  const [appreciation, setAppreciation] = useState(3);
  const [ownCosts, setOwnCosts] = useState(3500);

  const res = useMemo(() => {
    const years = rentProjection(rent, horizon, rentGrowth);
    const rentTotal = years.length ? years[years.length - 1].cumulative : 0;
    const monthsHorizon = Math.min(horizon * 12, b.baseRows.length);
    let paid = 0;
    for (let i = 0; i < monthsHorizon; i++) paid += b.baseRows[i].payment;
    const balanceAt = monthsHorizon > 0 ? b.baseRows[monthsHorizon - 1].balance : b.loan;
    const ownCostsTotal = ownCosts * monthsHorizon;
    const futurePrice = b.price * Math.pow(1 + appreciation / 100, horizon);
    const equity = Math.max(futurePrice - balanceAt, 0);
    const buyNetCost = b.down + paid + ownCostsTotal - equity;
    return { rentTotal, paid, balanceAt, ownCostsTotal, futurePrice, buyNetCost };
  }, [rent, rentGrowth, horizon, appreciation, ownCosts, b.baseRows, b.loan, b.down, b.price]);

  const diff = res.rentTotal - res.buyNetCost;
  const maxV = Math.max(Math.abs(res.rentTotal), Math.abs(res.buyNetCost), 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-14">
      <div className="space-y-6">
        <Slider label={t.rentVs.rentNow} value={rent} min={8000} max={80000} step={500} onChange={setRent} display={`${fmt(rent, lang)} Kč`} />
        <Slider label={t.rentVs.rentGrowth} value={rentGrowth} min={0} max={15} step={0.5} onChange={setRentGrowth} display={`${fmt2(rentGrowth, lang)}%`} />
        <Slider label={t.rentVs.horizon} value={horizon} min={1} max={30} step={1} onChange={setHorizon} display={`${horizon} ${plural(horizon, yw)}`} />
        <Slider label={t.rentVs.appr} value={appreciation} min={0} max={12} step={0.5} onChange={setAppreciation} display={`${fmt2(appreciation, lang)}%`} />
        <Slider label={t.rentVs.owner} value={ownCosts} min={0} max={20000} step={250} onChange={setOwnCosts} display={`${fmt(ownCosts, lang)} Kč`} hint={t.rentVs.ownerHint} />
      </div>
      <div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          <Metric label={t.rentVs.rentTotal} value={`${fmt(res.rentTotal, lang)} Kč`} />
          <Metric label={t.rentVs.mortPaid} value={`${fmt(res.paid, lang)} Kč`} sub={`${t.rentVs.plusDown} ${fmt(b.down, lang)} Kč`} />
          <Metric label={t.rentVs.future} value={`${fmt(res.futurePrice, lang)} Kč`} sub={`${t.rentVs.leftover} ${fmt(res.balanceAt, lang)} Kč`} />
        </div>
        <div className="mt-7 space-y-3">
          <Bar label={t.rentVs.rentCost} value={res.rentTotal} max={maxV} dark />
          <Bar label={t.rentVs.buyCost} value={res.buyNetCost} max={maxV} />
        </div>
        <div className="mt-6 bg-[#F4F3F3] px-5 sm:px-7 py-5">
          <p className="text-sm text-[#191919]/70 leading-relaxed">
            {diff > 0 ? t.rentVs.cheaperBuy : t.rentVs.cheaperRent}{" "}
            <b className="text-[#191919]">{fmt(Math.abs(diff), lang)} Kč</b>.
          </p>
        </div>
        <div className="mt-6">
          <Note>{t.rentVs.note}</Note>
        </div>
      </div>
    </div>
  );
}

function Bar({ label, value, max, dark }: { label: string; value: number; max: number; dark?: boolean }) {
  const w = Math.max(Math.min((Math.abs(value) / max) * 100, 100), 1);
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2 gap-3">
        <span className="text-xs text-[#191919]/60">{label}</span>
        <span className="text-sm tabular-nums text-[#191919]">{fmt(value)} Kč</span>
      </div>
      <div className="h-6 w-full bg-[#F4F3F3]">
        <div className="h-6 transition-all duration-500" style={{ width: `${w}%`, background: dark ? "#C9C8C6" : "#191919" }} />
      </div>
    </div>
  );
}

export function IncomePanel(b: BaseInputs) {
  const { t, lang } = useI18n();
  const yw = t.calc.yearWord as [string, string, string];
  const mw = t.calc.monthWord as [string, string, string];
  const [dsti, setDsti] = useState(40);
  const [income, setIncome] = useState(65000);
  const [coIncome, setCoIncome] = useState(0);
  const [otherDebt, setOtherDebt] = useState(0);
  const [saveMonthly, setSaveMonthly] = useState(15000);
  const [saved, setSaved] = useState(200000);
  const [saveReturn, setSaveReturn] = useState(4);

  const months = monthsToSave(b.down, saveMonthly, saved, saveReturn);
  const needed = requiredIncome(b.baseTotals.monthly, dsti / 100, coIncome);
  const combined = income + coIncome;
  const maxByIncome = maxLoan(Math.max(combined * (dsti / 100) - otherDebt, 0), b.ratePct, b.months);
  const maxPrice = maxByIncome / Math.max(1 - b.downPct / 100, 0.05);
  const ded = taxDeduction(b.baseTotals.totalInterest);
  const realCost = b.price + b.baseTotals.totalInterest;
  const ownDsti = combined > 0 ? (b.baseTotals.monthly / combined) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-14">
      <div className="space-y-6">
        <Sub title={t.income.dsti}>
          <Slider label={t.income.dsti} value={dsti} min={20} max={60} step={1} onChange={setDsti} display={`${dsti}%`} />
          <div className="mt-6 grid grid-cols-2 gap-4">
            <Field label={t.income.yourIncome} value={income} min={0} max={500000} step={1000} onChange={setIncome} />
            <Field label={t.income.co} value={coIncome} min={0} max={500000} step={1000} onChange={setCoIncome} />
          </div>
          <div className="mt-4">
            <Field label={t.income.other} value={otherDebt} min={0} max={80000} step={500} onChange={setOtherDebt} />
          </div>
        </Sub>
        <Sub title={t.income.saveTitle}>
          <div className="grid grid-cols-2 gap-4">
            <Field label={t.income.saved} value={saved} min={0} max={20000000} step={10000} onChange={setSaved} />
            <Field label={t.income.monthlySave} value={saveMonthly} min={0} max={200000} step={1000} onChange={setSaveMonthly} />
          </div>
          <div className="mt-5">
            <Slider label={t.income.yield} value={saveReturn} min={0} max={12} step={0.25} onChange={setSaveReturn} display={`${fmt2(saveReturn, lang)}%`} />
          </div>
        </Sub>
      </div>
      <div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          <Metric label={t.income.need} value={`${fmt(needed, lang)} Kč`} sub={coIncome > 0 ? t.income.withCo : undefined} />
          <Metric label={t.income.yourDsti} value={`${fmt2(ownDsti, lang)}%`} sub={ownDsti <= dsti ? t.income.pass : t.income.fail} />
          <Metric label={t.income.maxLoan} value={`${fmt(maxByIncome, lang)} Kč`} sub={`${t.income.maxPrice} ${fmt(maxPrice, lang)} Kč`} />
          <Metric
            label={t.income.saveTime}
            value={isFinite(months) ? `${months} ${plural(months, mw)}` : "—"}
            sub={isFinite(months) ? `${t.income.goal} ${fmt(b.down, lang)} Kč` : t.income.increase}
          />
          <Metric label={t.income.tax} value={`${fmt(ded.total, lang)} Kč`} sub={t.income.taxSub} />
          <Metric label={t.income.real} value={`${fmt(realCost, lang)} Kč`} sub={t.income.realSub} />
        </div>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Row number="01" title={t.income.coTitle}>
            <p className="text-xs text-[#191919]/60 leading-relaxed">{t.income.coBody}</p>
          </Row>
          <Row number="02" title={t.income.taxTitle}>
            <p className="text-xs text-[#191919]/60 leading-relaxed">{t.income.taxBody}</p>
          </Row>
          <Row number="03" title={t.income.bufferTitle}>
            <p className="text-xs text-[#191919]/60 leading-relaxed">
              {t.income.bufferBody} {fmt(combined * (dsti / 100) - otherDebt, lang)} Kč.
            </p>
          </Row>
        </div>
        <p className="hidden">{yw[0]}</p>
      </div>
    </div>
  );
}

export function ScenariosPanel(b: BaseInputs) {
  const { t, lang } = useI18n();
  const yw = t.calc.yearWord as [string, string, string];
  const mw = t.calc.monthWord as [string, string, string];
  const [incomeDrop, setIncomeDrop] = useState(20);
  const [extraMonthly, setExtraMonthly] = useState(3000);
  const [holidayMonths, setHolidayMonths] = useState(3);
  const [refiRate, setRefiRate] = useState(Math.max(b.ratePct - 0.8, 2));
  const [refiYear, setRefiYear] = useState(5);
  const [refiFee, setRefiFee] = useState(15000);
  const [priceShift, setPriceShift] = useState(0);
  const [rateShift, setRateShift] = useState(0);

  const extraT = useMemo(
    () => totalsOf(buildSchedule({ principal: b.loan, ratePct: b.ratePct, months: b.months, extraMonthly }), yw),
    [b.loan, b.ratePct, b.months, extraMonthly, yw],
  );
  const holidayT = useMemo(
    () =>
      totalsOf(
        buildSchedule({
          principal: b.loan,
          ratePct: b.ratePct,
          months: b.months,
          holidays: Array.from({ length: holidayMonths }, (_, i) => 13 + i),
        }),
        yw,
      ),
    [b.loan, b.ratePct, b.months, holidayMonths, yw],
  );
  const refi = useMemo(() => {
    const years = byYear(b.baseRows);
    const y = Math.min(refiYear, years.length);
    const row = years[y - 1];
    const balance = row ? row.balance : b.loan;
    const remaining = Math.max(b.months - (row ? row.year * 12 : 0), 1);
    const oldP = annuityPayment(balance, b.ratePct, remaining);
    const newP = annuityPayment(balance, refiRate, remaining);
    const saving = (oldP - newP) * remaining - refiFee;
    return { balance, remaining, oldP, newP, saving };
  }, [b.baseRows, b.loan, b.months, b.ratePct, refiRate, refiYear, refiFee]);

  const shiftedPrice = b.price * (1 + priceShift / 100);
  const shiftedLoan = shiftedPrice * (1 - b.downPct / 100);
  const shiftedPayment = annuityPayment(shiftedLoan, b.ratePct, b.months);
  const shiftedRatePayment = annuityPayment(b.loan, Math.max(b.ratePct + rateShift, 0.01), b.months);
  const droppedIncome = (b.baseTotals.monthly / 0.4) * (1 - incomeDrop / 100);
  const newDsti = droppedIncome > 0 ? (b.baseTotals.monthly / droppedIncome) * 100 : 0;
  const verdict = newDsti > 50 ? t.scenarios.risk : newDsti > 40 ? t.scenarios.edge : t.scenarios.ok;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-14">
      <div className="space-y-6">
        <Sub title={t.scenarios.drop}>
          <Slider label={t.scenarios.drop} value={incomeDrop} min={0} max={60} step={5} onChange={setIncomeDrop} display={`−${incomeDrop}%`} />
        </Sub>
        <Sub title={t.scenarios.extra}>
          <Slider label={t.scenarios.extra} value={extraMonthly} min={0} max={30000} step={500} onChange={setExtraMonthly} display={`${fmt(extraMonthly, lang)} Kč`} />
        </Sub>
        <Sub title={t.scenarios.holidays}>
          <Slider label={t.scenarios.holidays} value={holidayMonths} min={0} max={12} step={1} onChange={setHolidayMonths} display={`${holidayMonths}`} />
        </Sub>
        <Sub title={t.scenarios.refi}>
          <Slider label={t.scenarios.newRate} value={refiRate} min={2} max={12} step={0.05} onChange={setRefiRate} display={`${fmt2(refiRate, lang)}%`} />
          <div className="mt-6">
            <Slider label={t.scenarios.refiIn} value={refiYear} min={1} max={15} step={1} onChange={setRefiYear} display={`${refiYear}`} />
          </div>
          <div className="mt-5">
            <Field label={t.scenarios.fees} value={refiFee} min={0} max={80000} step={1000} onChange={setRefiFee} />
          </div>
        </Sub>
        <Sub title={t.scenarios.market}>
          <Slider label={t.scenarios.price} value={priceShift} min={-25} max={25} step={1} onChange={setPriceShift} display={`${priceShift > 0 ? "+" : ""}${priceShift}%`} />
          <div className="mt-6">
            <Slider label={t.scenarios.rateChange} value={rateShift} min={-3} max={3} step={0.1} onChange={setRateShift} display={`${rateShift > 0 ? "+" : ""}${fmt2(rateShift, lang)}`} />
          </div>
        </Sub>
      </div>
      <div className="space-y-3">
        <Scenario
          n="01"
          title={t.scenarios.s1t}
          body={interpolate(t.scenarios.s1, {
            pay: fmt(b.baseTotals.monthly, lang),
            inc: fmt(droppedIncome, lang),
            pct: fmt2(newDsti, lang),
            verdict,
          })}
        />
        <Scenario
          n="02"
          title={interpolate(t.scenarios.s2t, { extra: fmt(extraMonthly, lang) })}
          body={interpolate(t.scenarios.s2, {
            from: b.baseTotals.yearsLabel,
            to: extraT.yearsLabel,
            oi: fmt(b.baseTotals.totalInterest, lang),
            ni: fmt(extraT.totalInterest, lang),
            save: fmt(Math.max(b.baseTotals.totalInterest - extraT.totalInterest, 0), lang),
          })}
        />
        <Scenario
          n="03"
          title={interpolate(t.scenarios.s3t, { n: `${holidayMonths} ${plural(holidayMonths, mw)}` })}
          body={interpolate(t.scenarios.s3, {
            oi: fmt(b.baseTotals.totalInterest, lang),
            ni: fmt(holidayT.totalInterest, lang),
            d: fmt(Math.max(holidayT.totalInterest - b.baseTotals.totalInterest, 0), lang),
            from: b.baseTotals.yearsLabel,
            to: holidayT.yearsLabel,
          })}
        />
        <Scenario
          n="04"
          title={interpolate(t.scenarios.s4t, {
            rate: fmt2(refiRate, lang),
            y: `${refiYear} ${plural(refiYear, yw)}`,
          })}
          body={interpolate(t.scenarios.s4, {
            bal: fmt(refi.balance, lang),
            m: Math.round(refi.remaining),
            old: fmt(refi.oldP, lang),
            neu: fmt(refi.newP, lang),
            verdict: interpolate(refi.saving > 0 ? t.scenarios.worth : t.scenarios.notWorth, {
              n: fmt(Math.abs(refi.saving), lang),
            }),
          })}
        />
        <Scenario
          n="05"
          title={interpolate(t.scenarios.s5t, { dir: priceShift >= 0 ? "+" : "−", n: Math.abs(priceShift) })}
          body={interpolate(t.scenarios.s5, {
            price: fmt(shiftedPrice, lang),
            loan: fmt(shiftedLoan, lang),
            pay: fmt(shiftedPayment, lang),
          })}
        />
        <Scenario
          n="06"
          title={interpolate(t.scenarios.s6t, { dir: rateShift >= 0 ? "+" : "−", n: fmt2(Math.abs(rateShift), lang) })}
          body={interpolate(t.scenarios.s6, {
            old: fmt(b.baseTotals.monthly, lang),
            neu: fmt(shiftedRatePayment, lang),
            d: fmt(Math.abs(shiftedRatePayment - b.baseTotals.monthly), lang),
            y: fmt(Math.abs(shiftedRatePayment - b.baseTotals.monthly) * 12, lang),
          })}
        />
      </div>
    </div>
  );
}

function Scenario({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="bg-[#F4F3F3] hover:bg-[#eaeaea] transition-colors duration-200 px-4 sm:px-6 py-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[#191919]/40 text-sm tabular-nums">{n}</span>
        <span className="mx-1 text-[#191919]/30">/</span>
        <span className="font-medium text-sm text-[#191919]">{title}</span>
      </div>
      <p className="text-sm text-[#191919]/70 leading-relaxed">{body}</p>
    </div>
  );
}
