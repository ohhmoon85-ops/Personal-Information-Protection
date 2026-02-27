'use client';

import type { ChecklistItem } from '@/lib/checklistData';
import ChecklistItemComponent from './ChecklistItem';

interface Props {
  sectionId: string;
  sectionLabel: string;
  title: string;
  subtitle: string;
  badge?: React.ReactNode;
  icon: React.ReactNode;
  items: ChecklistItem[];
  checks: Record<string, boolean>;
  onToggle: (id: string) => void;
}

export default function ChecklistSection({
  sectionId,
  sectionLabel,
  title,
  subtitle,
  badge,
  icon,
  items,
  checks,
  onToggle,
}: Props) {
  const checkedCount = items.filter((i) => checks[i.id]).length;
  const total = items.length;
  const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

  return (
    <section className="bp-card p-5 md:p-6">
      {/* Extra corners */}
      <span className="bp-card-tr" aria-hidden="true" />
      <span className="bp-card-bl" aria-hidden="true" />

      {/* ── Section header ── */}
      <div className="mb-4">
        <div className="label-mono mb-1.5">{sectionId} // {sectionLabel}</div>

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#0D1F3C]">
            {icon}
            {title}
          </h2>
          {badge}
        </div>

        <p className="text-xs text-[#0D1F3C]/45 font-mono mt-1">{subtitle}</p>

        {/* Progress bar */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-[#0D1F3C]/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0D1F3C] transition-all duration-500 rounded-full"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-xs text-[#0D1F3C]/50 min-w-[52px] text-right">
            {checkedCount}/{total} 완료
          </span>
        </div>
      </div>

      {/* ── Items ── */}
      <div className="space-y-2">
        {items.map((item, idx) => (
          <ChecklistItemComponent
            key={item.id}
            item={item}
            checked={!!checks[item.id]}
            onToggle={onToggle}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
