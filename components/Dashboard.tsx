'use client';

import { Calendar, Clock, RefreshCw, ShieldCheck, AlertTriangle, ShieldX, Wifi, WifiOff } from 'lucide-react';
import type { ChecklistItem } from '@/lib/checklistData';
import type { ConnectionStatus } from '@/app/page';
import ComplianceGauge from './ComplianceGauge';
import ChecklistSection from './ChecklistSection';
import HistoryPanel from './HistoryPanel';
import type { DailyHistoryRecord, WeeklyHistoryRecord } from './HistoryPanel';

interface Props {
  dailyItems: ChecklistItem[];
  weeklyItems: ChecklistItem[];
  dailyChecks: Record<string, boolean>;
  weeklyChecks: Record<string, boolean>;
  onDailyToggle: (id: string) => void;
  onWeeklyToggle: (id: string) => void;
  onReset: () => void;
  complianceRate: number;
  checkedCount: number;
  totalItems: number;
  connectionStatus: ConnectionStatus;
  dailyHistory: DailyHistoryRecord[];
  weeklyHistory: WeeklyHistoryRecord[];
}

export default function Dashboard({
  dailyItems,
  weeklyItems,
  dailyChecks,
  weeklyChecks,
  onDailyToggle,
  onWeeklyToggle,
  onReset,
  complianceRate,
  checkedCount,
  totalItems,
  connectionStatus,
  dailyHistory,
  weeklyHistory,
}: Props) {
  const now = new Date();
  const isMonday = now.getDay() === 1;

  const dateStr = now.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const level = complianceRate >= 70 ? 'safe' : complianceRate >= 50 ? 'warning' : 'danger';

  const levelConfig = {
    safe: {
      label: '안전',
      color: '#22C55E',
      bg: 'bg-green-50',
      border: 'border-green-300',
      text: 'text-green-700',
      Icon: ShieldCheck,
      desc: '모든 보안 지침이 정상적으로 준수되고 있습니다.',
    },
    warning: {
      label: '주의',
      color: '#EAB308',
      bg: 'bg-yellow-50',
      border: 'border-yellow-300',
      text: 'text-yellow-700',
      Icon: AlertTriangle,
      desc: '일부 항목이 미완료입니다. 즉시 점검하고 보완하세요.',
    },
    danger: {
      label: '위험',
      color: '#EF4444',
      bg: 'bg-red-50',
      border: 'border-red-300',
      text: 'text-red-700',
      Icon: ShieldX,
      desc: '다수 항목 미준수. 개인정보 보안 조치를 즉시 이행하세요.',
    },
  }[level];

  const { Icon: LevelIcon } = levelConfig;

  const dailyCheckedCount = dailyItems.filter((i) => dailyChecks[i.id]).length;
  const weeklyCheckedCount = weeklyItems.filter((i) => weeklyChecks[i.id]).length;

  return (
    <main className="min-h-screen px-4 py-6 md:px-8 md:py-10 max-w-4xl mx-auto">

      {/* ════════════════════════════════
          HEADER
      ════════════════════════════════ */}
      <header className="mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#0D1F3C] leading-tight">
              한영자 희망 장학재단
            </h1>
            <p className="mt-1 font-mono text-[13px] tracking-wider text-[#E85D04]">
              개인정보 전용 PC 보안 점검 대시보드
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="font-mono text-[11px] text-[#0D1F3C]/45">{dateStr}</div>

            {/* Firebase 연결 상태 인디케이터 */}
            {connectionStatus === 'connected' && (
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-green-600">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <Wifi size={10} />
                실시간 동기화 중
              </div>
            )}
            {connectionStatus === 'connecting' && (
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-yellow-600">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                연결 중…
              </div>
            )}
            {connectionStatus === 'error' && (
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-red-500">
                <WifiOff size={10} />
                연결 오류
              </div>
            )}

            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#0D1F3C]/20 hover:border-[#E85D04] text-[11px] font-mono text-[#0D1F3C]/45 hover:text-[#E85D04] transition-colors rounded-sm"
              title="오늘 체크 기록을 초기화합니다"
            >
              <RefreshCw size={11} />
              체크 초기화
            </button>
          </div>
        </div>

        {/* Divider with crosshairs */}
        <div className="relative mt-4">
          <div className="border-b-2 border-[#0D1F3C]" />
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#E85D04]" />
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#E85D04]" />
        </div>
      </header>

      {/* ════════════════════════════════
          SECTION 01 — COMPLIANCE STATUS
      ════════════════════════════════ */}
      <section className="bp-card p-5 md:p-6 mb-6">
        <span className="bp-card-tr" aria-hidden="true" />
        <span className="bp-card-bl" aria-hidden="true" />

        <div className="label-mono mb-5">SECTION 01 // 준수율 현황 — COMPLIANCE STATUS</div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Gauge */}
          <div className="flex-shrink-0">
            <ComplianceGauge
              rate={complianceRate}
              checkedCount={checkedCount}
              totalItems={totalItems}
            />
          </div>

          {/* Right panel */}
          <div className="flex-1 w-full flex flex-col gap-4">
            {/* Level alert */}
            <div
              className={`flex items-start gap-3 p-4 border rounded-sm ${levelConfig.bg} ${levelConfig.border}`}
            >
              <LevelIcon size={22} className={levelConfig.text} />
              <div>
                <div className="font-mono text-[9px] tracking-widest text-[#0D1F3C]/45 mb-0.5">
                  CURRENT SECURITY LEVEL
                </div>
                <div className={`text-xl font-bold ${levelConfig.text}`}>
                  {levelConfig.label}
                </div>
                <p className="mt-1 text-xs text-[#0D1F3C]/60 leading-relaxed">
                  {levelConfig.desc}
                </p>
              </div>
            </div>

            {/* Sub stats */}
            <div className="grid grid-cols-2 gap-3">
              {/* Daily */}
              <div className="border border-[#0D1F3C]/15 p-3 bg-white/40">
                <div className="label-mono mb-2 flex items-center gap-1">
                  <Calendar size={9} />
                  Daily Check
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold font-mono text-[#0D1F3C]">
                    {dailyCheckedCount}
                  </span>
                  <span className="text-sm text-[#0D1F3C]/35 font-mono">
                    /{dailyItems.length}
                  </span>
                </div>
                <div className="mt-2 h-1 bg-[#0D1F3C]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0D1F3C] transition-all duration-500 rounded-full"
                    style={{
                      width: `${(dailyCheckedCount / dailyItems.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Weekly */}
              <div className="border border-[#0D1F3C]/15 p-3 bg-white/40">
                <div className="label-mono mb-2 flex items-center gap-1">
                  <Clock size={9} />
                  Weekly Check
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold font-mono text-[#0D1F3C]">
                    {weeklyCheckedCount}
                  </span>
                  <span className="text-sm text-[#0D1F3C]/35 font-mono">
                    /{weeklyItems.length}
                  </span>
                </div>
                <div className="mt-2 h-1 bg-[#0D1F3C]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E85D04] transition-all duration-500 rounded-full"
                    style={{
                      width: `${(weeklyCheckedCount / weeklyItems.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Defense in Depth legend */}
            <div className="border border-[#0D1F3C]/10 p-3 bg-white/30">
              <div className="label-mono mb-2">Defense in Depth — 심층 방어 계층</div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: '물리적', color: 'bg-blue-100 text-blue-700' },
                  { label: '시각적', color: 'bg-purple-100 text-purple-700' },
                  { label: '네트워크', color: 'bg-teal-100 text-teal-700' },
                  { label: '소프트웨어', color: 'bg-orange-100 text-orange-700' },
                  { label: '운영 절차', color: 'bg-gray-100 text-gray-600' },
                ].map(({ label, color }) => (
                  <span
                    key={label}
                    className={`text-[9px] font-mono px-2 py-0.5 border rounded-sm ${color}`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SECTION 02 — DAILY CHECKLIST
      ════════════════════════════════ */}
      <div className="mb-6">
        <ChecklistSection
          sectionId="SECTION 02"
          sectionLabel="일일 점검 — 운영 지침 제5조"
          title="일일 체크리스트"
          subtitle="매일 업무 시작 시 및 퇴근 전 반드시 확인하십시오"
          icon={<Calendar size={18} />}
          items={dailyItems}
          checks={dailyChecks}
          onToggle={onDailyToggle}
        />
      </div>

      {/* ════════════════════════════════
          SECTION 03 — WEEKLY CHECKLIST
      ════════════════════════════════ */}
      <div className="mb-6">
        <ChecklistSection
          sectionId="SECTION 03"
          sectionLabel="주간 점검 — 운영 지침 제6조"
          title="주간 체크리스트"
          subtitle="매주 월요일 업무 시작 시 확인하십시오 (Weekly — Every Monday)"
          badge={
            isMonday ? (
              <span className="text-[10px] font-mono bg-[#E85D04] text-white px-2.5 py-1 rounded-sm tracking-wider">
                ▸ 오늘 실시 요일
              </span>
            ) : (
              <span className="text-[10px] font-mono border border-[#0D1F3C]/20 text-[#0D1F3C]/45 px-2.5 py-1 rounded-sm">
                매주 월요일
              </span>
            )
          }
          icon={<Clock size={18} />}
          items={weeklyItems}
          checks={weeklyChecks}
          onToggle={onWeeklyToggle}
        />
      </div>

      {/* ════════════════════════════════
          SECTION 04 — COMPLIANCE HISTORY
      ════════════════════════════════ */}
      <HistoryPanel dailyHistory={dailyHistory} weeklyHistory={weeklyHistory} />

      {/* ════════════════════════════════
          FOOTER
      ════════════════════════════════ */}
      <footer className="border-t-2 border-[#0D1F3C]/15 pt-5 text-center">
        <div className="label-mono tracking-[0.15em] mb-1">
          한영자 희망 장학재단 정보보호팀 &nbsp;//&nbsp; 개인정보 전용 PC 운영 지침
        </div>
        <div className="font-mono text-[9px] text-[#0D1F3C]/25 tracking-wider">
          체크 데이터는 Firebase Realtime Database에 실시간 저장 · 공유됩니다
        </div>
        <div className="font-mono text-[9px] text-[#0D1F3C]/20 mt-0.5">
          일일 체크는 매일 자정 자동 갱신 &nbsp;|&nbsp; 주간 체크는 매주 월요일 갱신
        </div>
      </footer>
    </main>
  );
}
