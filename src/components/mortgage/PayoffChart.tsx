import { useState } from "react";
import type { YearRow } from "../../lib/mortgage";
import { fmt, fmt2 } from "../../lib/mortgage";
import { useI18n } from "../../i18n/LanguageContext";

export default function PayoffChart({ years, height = 300 }: { years: YearRow[]; height?: number }) {
  const { t, lang } = useI18n();
  const [hover, setHover] = useState<number | null>(null);
  if (!years.length) return null;

  const W = 800;
  const H = height;
  const padL = 8;
  const padR = 8;
  const padT = 18;
  const padB = 26;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxTotal = Math.max(...years.map((y) => y.principal + y.interest), 1);
  const maxBalance = Math.max(...years.map((y) => y.balance), 1);
  const slot = innerW / years.length;
  const barW = Math.max(Math.min(slot * 0.62, 44), 2);
  const yBal = (v: number) => padT + innerH - (v / maxBalance) * innerH;
  const balancePath = years
    .map((y, i) => {
      const x = padL + slot * i + slot / 2;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${yBal(y.balance).toFixed(1)}`;
    })
    .join(" ");
  const active = hover !== null ? years[hover] : null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-3">
        <Legend color="#191919" label={t.calc.homeShare} />
        <Legend color="#D6D5D3" label={t.calc.bankShare} />
        <Legend line label={t.calc.balance} />
        <div className="ml-auto text-xs text-[#191919]/45 min-h-[18px]">
          {active ? (
            <>
              {t.calc.yearOf} {active.year}: {t.calc.toBank}{" "}
              <b className="text-[#191919]">{fmt(active.interest, lang)} Kč</b> · {t.calc.toBody}{" "}
              <b className="text-[#191919]">{fmt(active.principal, lang)} Kč</b> · {t.calc.leftover}{" "}
              <b className="text-[#191919]">{fmt(active.balance, lang)} Kč</b>
            </>
          ) : (
            t.calc.hoverHint
          )}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }} role="img">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={padL}
            x2={W - padR}
            y1={padT + innerH * f}
            y2={padT + innerH * f}
            stroke="#EFEFEF"
            strokeWidth="1"
          />
        ))}
        {years.map((y, i) => {
          const x = padL + slot * i + slot / 2;
          const totalH = ((y.principal + y.interest) / maxTotal) * innerH;
          const prH = (y.principal / maxTotal) * innerH;
          const baseY = padT + innerH;
          const isHover = hover === i;
          return (
            <g key={y.year} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={x - barW / 2 - 6} y={padT} width={barW + 12} height={innerH} fill="transparent" />
              <rect
                x={x - barW / 2}
                y={baseY - totalH}
                width={barW}
                height={Math.max(totalH - prH, 0)}
                fill={isHover ? "#C9C8C6" : "#D6D5D3"}
              />
              <rect
                x={x - barW / 2}
                y={baseY - prH}
                width={barW}
                height={Math.max(prH, 0)}
                fill="#191919"
              />
              {years.length <= 30 && (
                <text
                  x={x}
                  y={H - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#191919"
                  fillOpacity={isHover ? 0.9 : 0.35}
                >
                  {y.year}
                </text>
              )}
            </g>
          );
        })}
        <path
          d={balancePath}
          fill="none"
          stroke="#191919"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {years.map((y, i) =>
          hover === i ? (
            <circle key={y.year} cx={padL + slot * i + slot / 2} cy={yBal(y.balance)} r="3" fill="#191919" />
          ) : null,
        )}
      </svg>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Mini
          label={t.calc.overpay}
          value={`${fmt(
            years.reduce((a, y) => a + y.interest, 0),
            lang,
          )} Kč`}
        />
        <Mini label={t.calc.closedIn} value={`${years.length}`} />
        <Mini
          label={t.calc.maxYearBank}
          value={`${fmt(Math.max(...years.map((y) => y.interest)), lang)} Kč`}
        />
        <Mini label={t.calc.firstYearPct} value={`${fmt2(years[0].interestShare, lang)} %`} />
      </div>
    </div>
  );
}

function Legend({ color, label, line }: { color?: string; label: string; line?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-[#191919]/55">
      {line ? (
        <svg width="18" height="8" viewBox="0 0 18 8">
          <path d="M0 4 H18" stroke="#191919" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      ) : (
        <span className="w-3 h-3" style={{ background: color }} />
      )}
      {label}
    </span>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">{label}</p>
      <p className="mt-1 text-sm text-[#191919] tabular-nums">{value}</p>
    </div>
  );
}
