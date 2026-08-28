import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{children}</p>
  );
}

export function Stat({
  label,
  value,
  sub,
  big,
}: {
  label: string;
  value: string;
  sub?: string;
  big?: boolean;
}) {
  return (
    <div className="border-t border-gray-200 pt-3">
      <p className="text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">{label}</p>
      <p
        className={`mt-1.5 text-[#191919] font-serif tracking-tight ${
          big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
        }`}
      >
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-[#191919]/50 leading-snug">{sub}</p>}
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
  hint?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm text-[#191919]/70">{label}</label>
        <span className="font-serif text-xl tracking-tight text-[#191919] tabular-nums">{display}</span>
      </div>
      <div className="mt-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            background: `linear-gradient(to right, #191919 0%, #191919 ${pct}%, #e5e5e5 ${pct}%, #e5e5e5 100%)`,
          }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-[#191919]/35 tabular-nums">
        <span>{min.toLocaleString("cs-CZ")}</span>
        {hint && <span className="text-[#191919]/40">{hint}</span>}
        <span>{max.toLocaleString("cs-CZ")}</span>
      </div>
    </div>
  );
}

export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-gray-200 no-scrollbar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`relative whitespace-nowrap px-3 sm:px-4 py-2.5 text-xs sm:text-sm transition-colors duration-200 ${
            active === tab.id ? "text-[#191919]" : "text-[#191919]/45 hover:text-[#191919]/75"
          }`}
        >
          {tab.label}
          {active === tab.id && (
            <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#191919] line-draw" />
          )}
        </button>
      ))}
    </div>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex bg-[#F4F3F3] p-0.5">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={`px-3 py-1.5 text-xs transition-colors duration-200 ${
            value === o.id ? "bg-[#191919] text-white" : "text-[#191919]/60 hover:text-[#191919]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Field({
  label,
  suffix,
  value,
  onChange,
  min = 0,
  max = 1_000_000_000,
  step = 1,
}: {
  label: string;
  suffix?: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.14em] text-[#191919]/45 font-medium">
        {label}
      </span>
      <span className="mt-1.5 flex items-center border-b border-gray-200 focus-within:border-[#191919] transition-colors duration-200">
        <input
          type="number"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full py-2 text-sm text-[#191919] bg-transparent outline-none tabular-nums"
        />
        {suffix && <span className="text-xs text-[#191919]/40 whitespace-nowrap">{suffix}</span>}
      </span>
    </label>
  );
}

export function Row({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <div className="bg-[#F4F3F3] px-4 sm:px-6 py-4 sm:py-5 h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[#191919]/40 text-sm tabular-nums">{number}</span>
        <span className="mx-1 text-[#191919]/30">/</span>
        <span className="font-medium text-sm text-[#191919]">{title}</span>
      </div>
      {children}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-xs text-[#191919]/45 leading-relaxed">{children}</p>;
}
