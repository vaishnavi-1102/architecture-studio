'use client';

interface Stat {
  value: string;
  label: string;
}

interface StatsRowProps {
  stats: Stat[];
  dark?: boolean;
}

export default function StatsRow({ stats, dark = false }: StatsRowProps) {
  return (
    <div className={`flex flex-wrap items-center gap-0 divide-x ${dark ? 'divide-white/15' : 'divide-[#E4DDD5]'}`}>
      {stats.map(({ value, label }) => (
        <div key={label} className="px-6 first:pl-0 last:pr-0 py-2">
          <p className={`font-display text-3xl md:text-4xl ${dark ? 'text-white' : 'text-[#1A1916]'}`}>
            {value}
          </p>
          <p className={`label mt-1 ${dark ? 'text-white/40' : ''}`}>{label}</p>
        </div>
      ))}
    </div>
  );
}
