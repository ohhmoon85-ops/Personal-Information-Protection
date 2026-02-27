'use client';

import { useState, useEffect, useCallback } from 'react';
import { dailyItems, weeklyItems } from '@/lib/checklistData';
import Dashboard from '@/components/Dashboard';

// ── LocalStorage key helpers ──────────────────────────────────────────────────
function getDailyStorageKey(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `hy_security_daily_${yyyy}-${mm}-${dd}`;
}

function getWeeklyStorageKey(): string {
  const d = new Date();
  // Find Monday of the current week
  const day = d.getDay(); // 0=Sun, 1=Mon, …
  const diff = day === 0 ? -6 : 1 - day; // offset to Monday
  const monday = new Date(d);
  monday.setDate(d.getDate() + diff);
  const yyyy = monday.getFullYear();
  const mm = String(monday.getMonth() + 1).padStart(2, '0');
  const dd = String(monday.getDate()).padStart(2, '0');
  return `hy_security_weekly_${yyyy}-${mm}-${dd}`;
}

function loadChecks(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveChecks(key: string, checks: Record<string, boolean>): void {
  try {
    localStorage.setItem(key, JSON.stringify(checks));
  } catch {
    // localStorage quota exceeded or unavailable — silently fail
  }
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [dailyChecks, setDailyChecks] = useState<Record<string, boolean>>({});
  const [weeklyChecks, setWeeklyChecks] = useState<Record<string, boolean>>({});

  // Hydrate from LocalStorage after mount (avoids SSR mismatch)
  useEffect(() => {
    setDailyChecks(loadChecks(getDailyStorageKey()));
    setWeeklyChecks(loadChecks(getWeeklyStorageKey()));
    setMounted(true);
  }, []);

  const handleDailyToggle = useCallback((id: string) => {
    setDailyChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveChecks(getDailyStorageKey(), next);
      return next;
    });
  }, []);

  const handleWeeklyToggle = useCallback((id: string) => {
    setWeeklyChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveChecks(getWeeklyStorageKey(), next);
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    const emptyDaily: Record<string, boolean> = {};
    const emptyWeekly: Record<string, boolean> = {};
    setDailyChecks(emptyDaily);
    setWeeklyChecks(emptyWeekly);
    saveChecks(getDailyStorageKey(), emptyDaily);
    saveChecks(getWeeklyStorageKey(), emptyWeekly);
  }, []);

  // ── Compliance calculation ──
  const totalItems = dailyItems.length + weeklyItems.length;
  const checkedCount =
    Object.values(dailyChecks).filter(Boolean).length +
    Object.values(weeklyChecks).filter(Boolean).length;
  const complianceRate =
    totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  // Skeleton while hydrating to avoid flicker
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-mono text-xs text-[#0D1F3C]/30 tracking-widest animate-pulse">
            INITIALIZING SECURITY DASHBOARD…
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
    />
  );
}
