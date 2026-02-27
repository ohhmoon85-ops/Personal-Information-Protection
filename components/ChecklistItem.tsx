'use client';

import { useState, useRef, useEffect } from 'react';
import { Check, Info } from 'lucide-react';
import type { ChecklistItem, Category } from '@/lib/checklistData';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/checklistData';

interface Props {
  item: ChecklistItem;
  checked: boolean;
  onToggle: (id: string) => void;
  index: number;
}

export default function ChecklistItemComponent({
  item,
  checked,
  onToggle,
  index,
}: Props) {
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Close tooltip when clicking outside
  useEffect(() => {
    if (!tooltipOpen) return;
    function handler(e: MouseEvent) {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setTooltipOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [tooltipOpen]);

  return (
    <div
      className={`
        relative flex items-start gap-3 p-3 border transition-all duration-150 cursor-pointer select-none rounded-sm
        ${
          checked
            ? 'bg-green-50/80 border-green-300'
            : 'bg-white/50 border-[#0D1F3C]/15 hover:border-[#0D1F3C]/30 hover:bg-white/70'
        }
      `}
      onClick={() => onToggle(item.id)}
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          onToggle(item.id);
        }
      }}
    >
      {/* ── Index ── */}
      <span className="font-mono text-[10px] text-[#0D1F3C]/30 pt-1 min-w-[18px] leading-none">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* ── Checkbox ── */}
      <div
        className={`
          mt-0.5 w-5 h-5 border-2 flex-shrink-0 flex items-center justify-center transition-all duration-150
          ${checked ? 'bg-green-500 border-green-500' : 'border-[#0D1F3C] bg-white'}
        `}
      >
        {checked && (
          <Check size={11} color="white" strokeWidth={3} className="check-animate" />
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold leading-snug transition-colors ${
            checked ? 'text-[#0D1F3C]/40 line-through' : 'text-[#0D1F3C]'
          }`}
        >
          {item.label}
        </p>
        <p className="text-xs text-[#0D1F3C]/45 mt-0.5 leading-relaxed">
          {item.detail}
        </p>
        {/* Category tag */}
        <span
          className={`
            inline-block mt-1.5 px-1.5 py-0.5 text-[9px] font-mono border rounded-sm
            ${CATEGORY_COLORS[item.category]}
          `}
        >
          {CATEGORY_LABELS[item.category].toUpperCase()}
        </span>
      </div>

      {/* ── Info / Tooltip ── */}
      <div className="relative flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <button
          ref={btnRef}
          type="button"
          className="p-1.5 rounded-sm hover:bg-[#0D1F3C]/8 transition-colors focus:outline-none focus:ring-1 focus:ring-[#E85D04]"
          onMouseEnter={() => setTooltipOpen(true)}
          onMouseLeave={() => setTooltipOpen(false)}
          onClick={() => setTooltipOpen((v) => !v)}
          aria-label="보안 목적 안내"
        >
          <Info
            size={14}
            className={`transition-colors ${tooltipOpen ? 'text-[#E85D04]' : 'text-[#0D1F3C]/30 hover:text-[#E85D04]'}`}
          />
        </button>

        {/* Tooltip panel */}
        {tooltipOpen && (
          <div
            ref={tooltipRef}
            className="absolute right-0 bottom-full mb-2 z-50 w-60 bg-[#0D1F3C] text-white shadow-2xl rounded-sm"
            onMouseEnter={() => setTooltipOpen(true)}
            onMouseLeave={() => setTooltipOpen(false)}
          >
            {/* Header */}
            <div className="px-3 pt-2.5 pb-1.5 border-b border-white/10">
              <span className="font-mono text-[9px] tracking-widest text-[#E85D04]">
                ▸ SECURITY PURPOSE
              </span>
            </div>
            {/* Body */}
            <p className="px-3 py-2.5 text-xs leading-relaxed text-white/85">
              {item.tooltip}
            </p>
            {/* Arrow */}
            <div className="absolute right-2.5 top-full overflow-hidden w-4 h-2">
              <div className="w-3 h-3 bg-[#0D1F3C] rotate-45 -translate-y-1.5 mx-auto" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
