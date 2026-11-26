"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import CodeBlock from "@/components/CodeBlock";

const STORAGE_KEY = "paw-modul-7-progress";

export const MODUL7_STEPS = [
  { id: "langkah-1", label: "Langkah 1: Persiapan Lingkungan" },
  { id: "langkah-2", label: "Langkah 2: Konfigurasi Database" },
  { id: "langkah-3", label: "Langkah 3: Pembuatan Model Data" },
  { id: "langkah-4", label: "Langkah 4: Migrasi Alembic & Seeding" },
  { id: "langkah-5", label: "Langkah 5: Schema Validasi (Marshmallow)" },
  { id: "langkah-6", label: "Langkah 6: Implementasi Service Layer" },
  { id: "langkah-7", label: "Langkah 7: API Endpoints & CORS" },
  { id: "langkah-8", label: "Langkah 8: Pengujian API & Unit Testing" },
] as const;

type StepId = (typeof MODUL7_STEPS)[number]["id"];

interface ProgressContextValue {
  completed: Record<string, boolean>;
  hydrated: boolean;
  toggleStep: (stepId: StepId) => void;
  resetProgress: () => void;
  completedCount: number;
  totalSteps: number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function Modul7ProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  // Read persisted state after mount to prevent SSR hydration mismatch.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setCompleted(parsed);
        }
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
    setHydrated(true);
  }, []);

  const persist = (next: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota or private-mode write errors.
    }
  };

  const toggleStep = (stepId: StepId) => {
    setCompleted((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      persist(next);
      return next;
    });
  };

  const resetProgress = () => {
    setCompleted({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const completedCount = MODUL7_STEPS.filter((s) => completed[s.id]).length;

  return (
    <ProgressContext.Provider
      value={{
        completed,
        hydrated,
        toggleStep,
        resetProgress,
        completedCount,
        totalSteps: MODUL7_STEPS.length,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

function useModul7Progress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useModul7Progress must be used inside Modul7ProgressProvider");
  }
  return ctx;
}

export function Modul7ProgressSummary() {
  const { completed, hydrated, toggleStep, resetProgress, completedCount, totalSteps } =
    useModul7Progress();
  const [showList, setShowList] = useState(false);
  const percent = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="m7-progress-card" role="region" aria-label="Progres praktikum Modul 7">
      <div className="m7-progress-top">
        <div>
          <div className="m7-progress-title">Progres Hands-On Praktikum</div>
          <div className="m7-progress-subtitle">
            {hydrated
              ? `${completedCount} dari ${totalSteps} langkah selesai (${percent}%)`
              : "Memuat progres tersimpan..."}
          </div>
        </div>
        <div className="m7-progress-actions">
          <button
            type="button"
            className="m7-btn-secondary"
            aria-expanded={showList}
            onClick={() => setShowList((v) => !v)}
          >
            {showList ? "Sembunyikan Daftar" : "Lihat Checklist"}
          </button>
          {hydrated && completedCount > 0 && (
            <button
              type="button"
              className="m7-btn-ghost"
              onClick={resetProgress}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div
        className="m7-progress-track"
        role="progressbar"
        aria-valuenow={completedCount}
        aria-valuemin={0}
        aria-valuemax={totalSteps}
        aria-label="Persentase langkah hands-on selesai"
      >
        <div className="m7-progress-fill" style={{ width: `${percent}%` }} />
      </div>

      {showList && (
        <ul className="m7-checklist-grid">
          {MODUL7_STEPS.map((step) => {
            const checked = Boolean(completed[step.id]);
            return (
              <li key={step.id} className="m7-checklist-item">
                <label className="m7-checklist-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStep(step.id)}
                    className="m7-checkbox-input"
                  />
                  <span className={checked ? "m7-step-done-text" : undefined}>
                    {step.label}
                  </span>
                </label>
                <a href={`#${step.id}`} className="m7-checklist-jump">
                  Buka
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function StepHeader({
  stepId,
  title,
}: {
  stepId: StepId;
  title: string;
}) {
  const { completed, toggleStep } = useModul7Progress();
  const checked = Boolean(completed[stepId]);

  return (
    <div className="m7-step-header">
      <h3 id={stepId} className="m7-step-heading">
        {title}
      </h3>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={`Tandai ${title} sebagai selesai`}
        onClick={() => toggleStep(stepId)}
        className={`m7-step-check-btn${checked ? " is-done" : ""}`}
      >
        <span className="m7-step-check-box" aria-hidden="true">
          {checked && (
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
            </svg>
          )}
        </span>
        <span>{checked ? "Selesai" : "Tandai Selesai"}</span>
      </button>
    </div>
  );
}

interface OsTabItem {
  id: "unix" | "windows";
  label: string;
  filename: string;
  language?: string;
  code: string;
  note?: string;
}

export function OsCommandTabs({
  groupId,
  tabs,
}: {
  groupId: string;
  tabs: OsTabItem[];
}) {
  const [active, setActive] = useState<string>(tabs[0]?.id ?? "unix");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.id === active);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActive(tabs[(idx + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActive(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  };

  if (!current) return null;

  return (
    <div className="m7-os-tabs">
      <div
        className="m7-os-tablist"
        role="tablist"
        aria-label="Pilih sistem operasi"
        onKeyDown={handleKeyDown}
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === current.id;
          return (
            <button
              key={tab.id}
              id={`${groupId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${groupId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={`m7-os-tab-btn${isSelected ? " active" : ""}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        id={`${groupId}-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`${groupId}-tab-${current.id}`}
        className="m7-os-panel"
      >
        <CodeBlock
          language={current.language ?? "bash"}
          filename={current.filename}
        >
          {current.code}
        </CodeBlock>
        {current.note && <p className="m7-os-note">{current.note}</p>}
      </div>
    </div>
  );
}

export function OsSetupTabs({
  groupId,
  tabs,
}: {
  groupId: string;
  tabs: {
    id: string;
    label: string;
    content: React.ReactNode;
  }[];
}) {
  const [active, setActive] = useState<string>(tabs[0]?.id ?? "");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.id === active);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActive(tabs[(idx + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActive(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  };

  if (!current) return null;

  return (
    <div className="m7-os-tabs">
      <div
        className="m7-os-tablist"
        role="tablist"
        aria-label="Pilih panduan instalasi berdasarkan sistem operasi"
        onKeyDown={handleKeyDown}
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === current.id;
          return (
            <button
              key={tab.id}
              id={`${groupId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${groupId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={`m7-os-tab-btn${isSelected ? " active" : ""}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        id={`${groupId}-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`${groupId}-tab-${current.id}`}
        className="m7-setup-panel"
      >
        {current.content}
      </div>
    </div>
  );
}

export function BonusReactCollapsible({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="m7-bonus-wrapper">
      <div className="m7-bonus-banner">
        <div className="m7-bonus-meta">
          <span className="m7-bonus-tag">MATERI BONUS</span>
          <h2 id="bonus-react" className="m7-bonus-title">
            Bonus: Implementasi Frontend React (JSX Murni)
          </h2>
          <p className="m7-bonus-desc">
            Opsional setelah seluruh endpoint REST API Backend berjalan normal.
            Bagian ini membangun antarmuka CRUD produk dengan React, React Router,
            Tailwind CSS, dan Fetch API yang terhubung langsung ke server Pyramid
            di <code>http://localhost:6543/api/v1</code>.
          </p>
        </div>
        <button
          type="button"
          className="m7-bonus-toggle"
          aria-expanded={open}
          aria-controls="bonus-react-content"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Tutup Materi Bonus" : "Buka Panduan Frontend React"}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      </div>

      {open && (
        <div id="bonus-react-content" className="m7-bonus-body">
          {children}
        </div>
      )}
    </div>
  );
}
