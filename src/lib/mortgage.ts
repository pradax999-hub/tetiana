export interface ScheduleRow {
  month: number;
  year: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
  lump: number;
}

export interface ScheduleOptions {
  principal: number;
  ratePct: number;
  months: number;
  extraMonthly?: number;
  extraFromMonth?: number;
  lump?: { month: number; amount: number; mode: "term" | "payment" };
  holidays?: number[];
  rateChanges?: { month: number; ratePct: number }[];
}

export function annuityPayment(principal: number, ratePct: number, months: number): number {
  if (months <= 0 || principal <= 0) return 0;
  const i = ratePct / 100 / 12;
  if (i === 0) return principal / months;
  return (principal * i) / (1 - Math.pow(1 + i, -months));
}

export function maxLoan(payment: number, ratePct: number, months: number): number {
  if (payment <= 0 || months <= 0) return 0;
  const i = ratePct / 100 / 12;
  if (i === 0) return payment * months;
  return (payment * (1 - Math.pow(1 + i, -months))) / i;
}

export function buildSchedule(o: ScheduleOptions): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  let rate = o.ratePct;
  let i = rate / 100 / 12;
  let balance = o.principal;
  if (balance <= 0 || o.months <= 0) return rows;
  let payment = annuityPayment(o.principal, o.ratePct, o.months);
  const extra = o.extraMonthly ?? 0;
  const extraFrom = o.extraFromMonth ?? 1;
  const holidays = new Set(o.holidays ?? []);

  let m = 1;
  const hardCap = o.months * 3 + 1200;
  while (balance > 0.005 && m <= hardCap) {
    const change = (o.rateChanges ?? []).find((c) => c.month === m);
    if (change && change.ratePct !== rate) {
      rate = change.ratePct;
      i = rate / 100 / 12;
      payment = annuityPayment(balance, rate, Math.max(o.months - m + 1, 1));
    }
    const interest = balance * i;
    const isHoliday = holidays.has(m);
    let pay = isHoliday ? interest : payment + (m >= extraFrom ? extra : 0);
    let principalPart = pay - interest;
    if (principalPart < 0) principalPart = 0;
    if (principalPart > balance) {
      principalPart = balance;
      pay = principalPart + interest;
    }
    balance -= principalPart;

    let lumpApplied = 0;
    if (o.lump && m === o.lump.month && balance > 0.005) {
      lumpApplied = Math.min(o.lump.amount, balance);
      balance -= lumpApplied;
      if (o.lump.mode === "payment") {
        payment =
          balance <= 0.005 ? 0 : annuityPayment(balance, o.ratePct, Math.max(o.months - m, 1));
      }
    }

    rows.push({
      month: m,
      year: Math.ceil(m / 12),
      payment: pay,
      interest,
      principal: principalPart,
      balance,
      lump: lumpApplied,
    });
    m += 1;
  }
  return rows;
}

export interface Totals {
  monthly: number;
  totalPaid: number;
  totalInterest: number;
  overpaymentPct: number;
  months: number;
  yearsLabel: string;
}

export function yearsLabelOf(months: number, words: [string, string, string]): string {
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const y = yrs ? `${yrs} ${plural(yrs, words)}` : "";
  return y.trim() || (mos ? `${mos}` : "—");
}

export function totalsOf(rows: ScheduleRow[], yearWords: [string, string, string] = ["rok", "roky", "let"]): Totals {
  if (!rows.length) {
    return { monthly: 0, totalPaid: 0, totalInterest: 0, overpaymentPct: 0, months: 0, yearsLabel: "—" };
  }
  let totalPaid = 0;
  let totalInterest = 0;
  for (const r of rows) {
    totalPaid += r.payment + r.lump;
    totalInterest += r.interest;
  }
  const loan = rows.reduce((acc, r) => acc + r.principal + r.lump, 0);
  const months = rows.length;
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const yearsLabel =
    (yrs ? `${yrs} ${plural(yrs, yearWords)}` : "") + (mos ? ` ${mos}` : "");
  return {
    monthly: rows[0].payment,
    totalPaid,
    totalInterest,
    overpaymentPct: loan > 0 ? (totalInterest / loan) * 100 : 0,
    months,
    yearsLabel: yearsLabel.trim() || "—",
  };
}

export interface YearRow {
  year: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
  interestShare: number;
}

export function byYear(rows: ScheduleRow[]): YearRow[] {
  const map = new Map<number, YearRow>();
  for (const r of rows) {
    const cur = map.get(r.year) ?? {
      year: r.year,
      payment: 0,
      interest: 0,
      principal: 0,
      balance: r.balance,
      interestShare: 0,
    };
    cur.payment += r.payment + r.lump;
    cur.interest += r.interest;
    cur.principal += r.principal + r.lump;
    cur.balance = r.balance;
    map.set(r.year, cur);
  }
  const out = [...map.values()].sort((a, b) => a.year - b.year);
  for (const y of out) {
    y.interestShare = y.payment > 0 ? (y.interest / y.payment) * 100 : 0;
  }
  return out;
}

export function requiredIncome(payment: number, share = 0.4, otherIncome = 0): number {
  if (share <= 0) return 0;
  return Math.max(payment / share - otherIncome, 0);
}

export function monthsToSave(target: number, monthly: number, initial = 0, annualPct = 0): number {
  if (target <= 0) return 0;
  if (monthly <= 0) return Infinity;
  let savings = initial;
  let m = 0;
  while (savings < target && m < 1200) {
    savings = savings * (1 + annualPct / 100 / 12) + monthly;
    m += 1;
  }
  return m;
}

export function rentProjection(
  monthlyRent: number,
  years: number,
  growthPct: number,
): { year: number; annual: number; cumulative: number }[] {
  const out: { year: number; annual: number; cumulative: number }[] = [];
  let cumulative = 0;
  for (let y = 1; y <= years; y++) {
    const rent = monthlyRent * Math.pow(1 + growthPct / 100, y - 1);
    const annual = rent * 12;
    cumulative += annual;
    out.push({ year: y, annual, cumulative });
  }
  return out;
}

export function taxDeduction(totalInterest: number) {
  // Czech: interest on housing loan can be deducted, cap historically 150_000 CZK / year
  // We show a simple 15% effective relief on interest as an illustration (not tax advice)
  const yearlyCap = 150_000;
  const years = Math.max(Math.round(totalInterest > 0 ? 1 : 0), 1);
  void years;
  const relief = Math.min(totalInterest, yearlyCap * 30) * 0.15;
  return { total: relief, yearlyCap };
}

export function plural(n: number, forms: [string, string, string]): string {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (forms[0] === "year" || forms[0] === "month") {
    return n === 1 ? forms[0] : forms[1];
  }
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}

const localeMap = { cs: "cs-CZ", uk: "uk-UA", en: "en-GB" } as const;

export function fmt(n: number, lang: keyof typeof localeMap = "cs"): string {
  if (!isFinite(n)) return "—";
  return new Intl.NumberFormat(localeMap[lang], { maximumFractionDigits: 0 }).format(Math.round(n));
}
export function fmt2(n: number, lang: keyof typeof localeMap = "cs"): string {
  if (!isFinite(n)) return "—";
  return new Intl.NumberFormat(localeMap[lang], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}
