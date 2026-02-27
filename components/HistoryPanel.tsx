'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Calendar, Clock, ShieldCheck, AlertTriangle, ShieldX } from 'lucide-react';

export interface DailyHistoryRecord {
  date: string;          // 'YYYY-MM-DD'
  checkedCount: number;
  totalItems: number;
  rate: number;          // 0-100
}

export interface WeeklyHistoryRecord {
  weekStartDate: string; // 'YYYY-MM-DD' (해당 주 월요일)
  checkedCount: number;
  totalItems: number;
  rate: number;
}

interface Props {
  dailyHistory: DailyHistoryRecord[];
  weeklyHistory: WeeklyHistoryRecord[];
}

type Tab = 'daily' | 'weekly';

function LevelBadge({ rate }: { rate: number }) {
  if (rate >= 70)
    return (
      <span className="inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 bg-green-50 text-green-700 border border-green-300 rounded-sm">
        <ShieldCheck size={8} />
        안전
      </span>
    );
  if (rate >= 50)
    return (
      <span className="inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 bg-yellow-50 text-yellow-700 border border-yellow-300 rounded-sm">
        <AlertTriangle size={8} />
        주의
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 bg-red-50 text-red-700 border border-red-300 rounded-sm">
      <ShieldX size={8} />
      위험
    </span>
  );
}

function MiniBar({ rate }: { rate: number }) {
  const color = rate >= 70 ? 'bg-green-500' : rate >= 50 ? 'bg-yellow-400' : 'bg-red-500';
  return (
    <div className="w-16 h-1.5 bg-[#0D1F3C]/10 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all`}
        style={{ width: `${rate}%` }}
      />
    </div>
  );
}

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-');
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  return date.toLocaleDateString('ko-KR', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  });
}

function formatWeek(dateStr: string): string {
  const [y, m, d] = dateStr.split('-');
  const monday = new Date(Number(y), Number(m) - 1, Number(d));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  return `${monday.toLocaleDateString('ko-KR', opts)} ~ ${sunday.toLocaleDateString('ko-KR', opts)}`;
}

export default function HistoryPanel({ dailyHistory, weeklyHistory }: Props) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('daily');

  const hasData = dailyHistory.length > 0 || weeklyHistory.length > 0;

  return (
    <section className="bp-card mb-10">
      <span className="bp-card-tr" aria-hidden="true" />
      <span className="bp-card-bl" aria-hidden="true" />

      {/* ── 패널 헤더 (토글 버튼) ── */}
      <button
        className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-[#0D1F3C]/[0.02] transition-colors"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div>
          <div className="label-mono mb-1">SECTION 04 // 점검 이력 — COMPLIANCE HISTORY</div>
          <div className="text-sm font-semibold text-[#0D1F3C] mt-1">과거 보안 점검 기록</div>
          <div className="text-[10px] font-mono text-[#0D1F3C]/45 mt-0.5">
            이사장 및 임직원은 이 섹션에서 사무국의 보안 점검 이력을 확인할 수 있습니다
          </div>
        </div>
        <div className="flex-shrink-0 ml-4 text-[#0D1F3C]/40 hover:text-[#E85D04] transition-colors">
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {/* ── 펼쳐진 내용 ── */}
      {open && (
        <div className="px-5 md:px-6 pb-5 md:pb-6">
          <div className="border-t border-[#0D1F3C]/10 pt-4">

            {/* 탭 */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setTab('daily')}
                className={`flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 border rounded-sm transition-colors ${
                  tab === 'daily'
                    ? 'bg-[#0D1F3C] text-white border-[#0D1F3C]'
                    : 'text-[#0D1F3C]/50 border-[#0D1F3C]/20 hover:border-[#0D1F3C]/40'
                }`}
              >
                <Calendar size={9} />
                일일 이력
                {dailyHistory.length > 0 && (
                  <span className="ml-1 opacity-60">({dailyHistory.length})</span>
                )}
              </button>
              <button
                onClick={() => setTab('weekly')}
                className={`flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 border rounded-sm transition-colors ${
                  tab === 'weekly'
                    ? 'bg-[#0D1F3C] text-white border-[#0D1F3C]'
                    : 'text-[#0D1F3C]/50 border-[#0D1F3C]/20 hover:border-[#0D1F3C]/40'
                }`}
              >
                <Clock size={9} />
                주간 이력
                {weeklyHistory.length > 0 && (
                  <span className="ml-1 opacity-60">({weeklyHistory.length})</span>
                )}
              </button>
            </div>

            {/* 데이터 없음 */}
            {!hasData && (
              <div className="text-center py-8 text-[#0D1F3C]/30 font-mono text-xs">
                아직 저장된 이력이 없습니다.
              </div>
            )}

            {/* 일일 이력 테이블 */}
            {tab === 'daily' && dailyHistory.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#0D1F3C]/15">
                      {['날짜', '완료', '준수율', '수준', '현황'].map((h) => (
                        <th
                          key={h}
                          className="pb-2 pr-4 text-[9px] font-mono tracking-widest text-[#0D1F3C]/35 whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dailyHistory.map((rec) => (
                      <tr
                        key={rec.date}
                        className="border-b border-[#0D1F3C]/[0.06] hover:bg-[#0D1F3C]/[0.02] transition-colors"
                      >
                        <td className="py-2 pr-4 font-mono text-[11px] text-[#0D1F3C]/70 whitespace-nowrap">
                          {formatDate(rec.date)}
                        </td>
                        <td className="py-2 pr-4 font-mono text-[11px] text-[#0D1F3C]">
                          {rec.checkedCount}
                          <span className="text-[#0D1F3C]/30">/{rec.totalItems}</span>
                        </td>
                        <td className="py-2 pr-4 font-mono text-[12px] font-bold text-[#0D1F3C]">
                          {rec.rate}%
                        </td>
                        <td className="py-2 pr-4">
                          <LevelBadge rate={rec.rate} />
                        </td>
                        <td className="py-2">
                          <MiniBar rate={rec.rate} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'daily' && dailyHistory.length === 0 && hasData && (
              <div className="text-center py-8 text-[#0D1F3C]/30 font-mono text-xs">
                일일 점검 이력이 없습니다.
              </div>
            )}

            {/* 주간 이력 테이블 */}
            {tab === 'weekly' && weeklyHistory.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#0D1F3C]/15">
                      {['주차', '완료', '준수율', '수준', '현황'].map((h) => (
                        <th
                          key={h}
                          className="pb-2 pr-4 text-[9px] font-mono tracking-widest text-[#0D1F3C]/35 whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {weeklyHistory.map((rec) => (
                      <tr
                        key={rec.weekStartDate}
                        className="border-b border-[#0D1F3C]/[0.06] hover:bg-[#0D1F3C]/[0.02] transition-colors"
                      >
                        <td className="py-2 pr-4 font-mono text-[11px] text-[#0D1F3C]/70 whitespace-nowrap">
                          {formatWeek(rec.weekStartDate)}
                        </td>
                        <td className="py-2 pr-4 font-mono text-[11px] text-[#0D1F3C]">
                          {rec.checkedCount}
                          <span className="text-[#0D1F3C]/30">/{rec.totalItems}</span>
                        </td>
                        <td className="py-2 pr-4 font-mono text-[12px] font-bold text-[#0D1F3C]">
                          {rec.rate}%
                        </td>
                        <td className="py-2 pr-4">
                          <LevelBadge rate={rec.rate} />
                        </td>
                        <td className="py-2">
                          <MiniBar rate={rec.rate} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'weekly' && weeklyHistory.length === 0 && hasData && (
              <div className="text-center py-8 text-[#0D1F3C]/30 font-mono text-xs">
                주간 점검 이력이 없습니다.
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
}
