'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ref, onValue, set, off, get } from 'firebase/database';
import { db } from '@/lib/firebase';
import { dailyItems, weeklyItems } from '@/lib/checklistData';
import Dashboard from '@/components/Dashboard';
import type { DailyHistoryRecord, WeeklyHistoryRecord } from '@/components/HistoryPanel';

export type ConnectionStatus = 'connecting' | 'connected' | 'error';

// ── 날짜 키 헬퍼 ──────────────────────────────────────────────────────────────
function makeDailyKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function makeWeeklyKey(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; // 이번 주 월요일로 오프셋
  const monday = new Date(d);
  monday.setDate(d.getDate() + diff);
  return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`;
}

// ── 메인 페이지 ───────────────────────────────────────────────────────────────
export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [dailyChecks, setDailyChecks] = useState<Record<string, boolean>>({});
  const [weeklyChecks, setWeeklyChecks] = useState<Record<string, boolean>>({});
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('connecting');
  const [dailyHistory, setDailyHistory] = useState<DailyHistoryRecord[]>([]);
  const [weeklyHistory, setWeeklyHistory] = useState<WeeklyHistoryRecord[]>([]);

  // 세션 중 날짜가 바뀌지 않으므로 한 번만 계산
  const dailyPath = useMemo(() => `security/daily/${makeDailyKey()}`, []);
  const weeklyPath = useMemo(() => `security/weekly/${makeWeeklyKey()}`, []);
  const todayKey = useMemo(() => makeDailyKey(), []);
  const thisWeekKey = useMemo(() => makeWeeklyKey(), []);

  // ── Firebase 실시간 구독 ──
  useEffect(() => {
    const dailyRef  = ref(db, dailyPath);
    const weeklyRef = ref(db, weeklyPath);

    // 일일 체크 구독 — 연결 상태도 이 리스너에서 판단
    onValue(
      dailyRef,
      (snapshot) => {
        setDailyChecks(snapshot.val() ?? {});
        setConnectionStatus('connected');
        setMounted(true);
      },
      (error) => {
        console.error('[Firebase] daily read error:', error);
        setConnectionStatus('error');
        setMounted(true);
      },
    );

    // 주간 체크 구독
    onValue(weeklyRef, (snapshot) => {
      setWeeklyChecks(snapshot.val() ?? {});
    });

    return () => {
      off(dailyRef);
      off(weeklyRef);
    };
  }, [dailyPath, weeklyPath]);

  // ── 과거 이력 한 번만 로드 ──
  useEffect(() => {
    // 일일 이력
    get(ref(db, 'security/daily')).then((snapshot) => {
      if (!snapshot.exists()) return;
      const allDays = snapshot.val() as Record<string, Record<string, boolean>>;
      const records: DailyHistoryRecord[] = Object.entries(allDays)
        .filter(([date]) => date !== todayKey)
        .map(([date, checks]) => {
          const values = Object.values(checks ?? {});
          const checkedCount = values.filter(Boolean).length;
          const total = dailyItems.length;
          const rate = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
          return { date, checkedCount, totalItems: total, rate };
        })
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 30);
      setDailyHistory(records);
    }).catch(console.error);

    // 주간 이력
    get(ref(db, 'security/weekly')).then((snapshot) => {
      if (!snapshot.exists()) return;
      const allWeeks = snapshot.val() as Record<string, Record<string, boolean>>;
      const records: WeeklyHistoryRecord[] = Object.entries(allWeeks)
        .filter(([weekStart]) => weekStart !== thisWeekKey)
        .map(([weekStartDate, checks]) => {
          const values = Object.values(checks ?? {});
          const checkedCount = values.filter(Boolean).length;
          const total = weeklyItems.length;
          const rate = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
          return { weekStartDate, checkedCount, totalItems: total, rate };
        })
        .sort((a, b) => b.weekStartDate.localeCompare(a.weekStartDate))
        .slice(0, 12);
      setWeeklyHistory(records);
    }).catch(console.error);
  }, [todayKey, thisWeekKey]);

  // ── 핸들러: 개별 항목 토글 (낙관적 업데이트 → Firebase 기록) ──
  const handleDailyToggle = useCallback(
    (id: string) => {
      const newValue = !dailyChecks[id];
      setDailyChecks((prev) => ({ ...prev, [id]: newValue }));
      set(ref(db, `${dailyPath}/${id}`), newValue).catch(console.error);
    },
    [dailyChecks, dailyPath],
  );

  const handleWeeklyToggle = useCallback(
    (id: string) => {
      const newValue = !weeklyChecks[id];
      setWeeklyChecks((prev) => ({ ...prev, [id]: newValue }));
      set(ref(db, `${weeklyPath}/${id}`), newValue).catch(console.error);
    },
    [weeklyChecks, weeklyPath],
  );

  // ── 핸들러: 오늘 전체 초기화 ──
  const handleReset = useCallback(async () => {
    setDailyChecks({});
    setWeeklyChecks({});
    await Promise.all([
      set(ref(db, dailyPath), null),
      set(ref(db, weeklyPath), null),
    ]);
  }, [dailyPath, weeklyPath]);

  // ── 준수율 계산 ──
  const totalItems = dailyItems.length + weeklyItems.length;
  const checkedCount =
    Object.values(dailyChecks).filter(Boolean).length +
    Object.values(weeklyChecks).filter(Boolean).length;
  const complianceRate =
    totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  // ── Firebase 연결 전 스켈레톤 ──
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="font-mono text-xs text-[#0D1F3C]/30 tracking-widest animate-pulse">
            CONNECTING TO SECURITY DATABASE…
          </div>
          <div className="font-mono text-[9px] text-[#0D1F3C]/20 tracking-wider">
            Firebase Realtime Database
          </div>
        </div>
      </div>
    );
  }

  return (
    <Dashboard
      dailyItems={dailyItems}
      weeklyItems={weeklyItems}
      dailyChecks={dailyChecks}
      weeklyChecks={weeklyChecks}
      onDailyToggle={handleDailyToggle}
      onWeeklyToggle={handleWeeklyToggle}
      onReset={handleReset}
      complianceRate={complianceRate}
      checkedCount={checkedCount}
      totalItems={totalItems}
      connectionStatus={connectionStatus}
      dailyHistory={dailyHistory}
      weeklyHistory={weeklyHistory}
    />
  );
}
