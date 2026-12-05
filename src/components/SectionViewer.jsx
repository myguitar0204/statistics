import React, { useState, useEffect } from 'react';
import {
  Lightbulb,
  AlertTriangle,
  CheckSquare,
  Monitor,
  FileText,
  Copy,
  Check,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  Lock,
  BookOpen,
} from 'lucide-react';
import { RenderSectionWidget } from './InteractiveWidgets';

export default function SectionViewer({
  chapter,
  section,
  isCompleted,
  onToggleComplete,
  prevNav,
  nextNav,
  onNavigate,
}) {
  const [activeHighlight, setActiveHighlight] = useState(null);
  const [copiedApa, setCopiedApa] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});

  // Reset local interactive state when switching sections
  useEffect(() => {
    setActiveHighlight(null);
    setCopiedApa(false);
    setQuizAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [section.id]);

  const handleCopyApa = (text) => {
    navigator.clipboard?.writeText(text);
    setCopiedApa(true);
    setTimeout(() => setCopiedApa(false), 2200);
  };

  // Pending Chapter / Section Placeholder View (Ch04 - Ch16)
  if (section.status === 'pending' || chapter.status === 'pending') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              Chapter {chapter.number} · {chapter.title}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" />
              待擴充章節框架（Phase 2+ 依序開放）
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
            {section.code} {section.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mb-6">
            {chapter.subtitle}
          </p>

          {chapter.professorNote && (
            <div className="mb-6 rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/70 p-4 text-xs sm:text-sm text-rose-900 dark:text-rose-200 leading-relaxed flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>{chapter.professorNote}</div>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-5 mb-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              本節預計擴充核心重點：
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
              {section.preview}
            </p>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              本章整體學習目標藍圖：
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {chapter.learningGoals?.map((g, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onNavigate('ch01', '1-1')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition"
            >
              <BookOpen className="w-4 h-4" />
              返回已開放實戰教材（Ch01～Ch03）
            </button>
            <div className="flex items-center gap-2">
              {prevNav && (
                <button
                  type="button"
                  onClick={() => onNavigate(prevNav.chapterId, prevNav.id)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  ← 上一節 ({prevNav.code})
                </button>
              )}
              {nextNav && (
                <button
                  type="button"
                  onClick={() => onNavigate(nextNav.chapterId, nextNav.id)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  下一節 ({nextNav.code}) →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { concept, conditions, softwareSteps, reportAndApa, quiz, interactiveWidget } = section;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Top Hero Header */}
      <header className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
              Chapter {chapter.number} · {chapter.title}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              本章約 {chapter.estimatedMinutes} 分鐘
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(section.id)}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border transition ${
              isCompleted
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-emerald-500'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? '已完成本節學習 ✓' : '標記本節為「已完成」'}
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          <span className="text-indigo-600 dark:text-indigo-400 mr-2 font-mono">{section.code}</span>
          {section.title}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {chapter.subtitle}
        </p>

        {/* Quick Anchor Jump Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2 text-xs">
          <a href="#mod-1" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-300 font-medium">
            1. 白話觀念翻譯
          </a>
          <a href="#mod-2" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-300 font-medium">
            2. 使用時機與前提
          </a>
          <a href="#mod-3" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-300 font-medium">
            3. {softwareSteps.software} 操作路徑
          </a>
          <a href="#mod-4" className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-semibold">
            4. 報表判讀 & APA 寫作範本 ★
          </a>
          <a href="#mod-5" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-300 font-medium">
            5. 情境小測驗
          </a>
        </div>
      </header>

      {/* =====================================================================
       * MODULE 1: 白話觀念翻譯
       * ===================================================================== */}
      <section id="mod-1" className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm scroll-mt-20">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <Lightbulb className="w-5 h-5" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Module 01 · Plain-Language Concept
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              白話觀念翻譯
            </h2>
          </div>
        </div>

        {/* Analogy Box */}
        <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 p-4 sm:p-5 mb-5">
          <div className="font-bold text-amber-950 dark:text-amber-200 text-sm sm:text-base mb-2">
            💡 {concept.analogyTitle}
          </div>
          <p className="text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
            {concept.analogyText}
          </p>
        </div>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
          {concept.coreExplanation}
        </p>

        {/* Key Terms Grid */}
        {concept.keyTerms?.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
            {concept.keyTerms.map((kt, i) => (
              <div
                key={i}
                className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 p-4"
              >
                <div className="font-bold text-sm text-indigo-700 dark:text-indigo-300 mb-1.5">
                  {kt.term}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {kt.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Professor Oral Defense Tip */}
        {concept.professorTip && (
          <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border-l-4 border-rose-500 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-rose-950 dark:text-rose-200 leading-relaxed">
              <strong className="font-bold block mb-0.5">🎓 教授口試避坑指南：</strong>
              {concept.professorTip}
            </div>
          </div>
        )}

        {/* Embedded Interactive Recharts Widget if applicable */}
        {interactiveWidget && <RenderSectionWidget widgetId={interactiveWidget} />}
      </section>

      {/* =====================================================================
       * MODULE 2: 使用時機與前置條件
       * ===================================================================== */}
      <section id="mod-2" className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm scroll-mt-20">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <CheckSquare className="w-5 h-5" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Module 02 · When to Use & Assumptions
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              使用時機與前置條件
            </h2>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              📌 論文使用時機：
            </h3>
            <ul className="space-y-2">
              {conditions.whenToUse.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
              📊 適用變數尺度與角色要求：
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {conditions.variableTypes.map((vt, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5"
                >
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                    {vt.scale}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    角色：{vt.role}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    實例：{vt.examples}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              ⚠️ 統計假設與實務前提條件：
            </h3>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              {conditions.assumptions.map((asmp, i) => (
                <p key={i} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  • {asmp}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * MODULE 3: SPSS / AMOS 操作路徑
       * ===================================================================== */}
      <section id="mod-3" className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <Monitor className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Module 03 · Step-by-Step Software Guide
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {softwareSteps.software} 軟體操作路徑
              </h2>
            </div>
          </div>
          <span className="px-3 py-1 rounded-lg bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200 text-xs font-bold">
            {softwareSteps.software}
          </span>
        </div>

        {/* Highlighted Menu Breadcrumb */}
        <div className="rounded-xl bg-slate-900 dark:bg-slate-950 text-sky-300 px-4 py-3 mb-5 font-mono text-xs sm:text-sm border border-slate-800 overflow-x-auto">
          <span className="text-slate-400 mr-2 select-none">點擊路徑 ▸</span>
          {softwareSteps.menuPath}
        </div>

        <div className="space-y-4">
          {softwareSteps.steps.map((st) => (
            <div
              key={st.step}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-800/30"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {st.step}
                </span>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {st.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-8 mb-3">
                {st.detail}
              </p>
              {st.checkItems?.length > 0 && (
                <div className="pl-8 flex flex-wrap gap-2">
                  {st.checkItems.map((chk, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-sky-200 dark:border-sky-800/70 text-xs font-medium text-sky-900 dark:text-sky-200"
                    >
                      <Check className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      {chk}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
       * MODULE 4: 報表判讀與論文寫作範本（核心重點）
       * ===================================================================== */}
      <section id="mod-4" className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-500/40 dark:border-indigo-500/40 p-6 sm:p-7 shadow-md scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Module 04 · Core Focus: Output Reading & APA 7th Writing
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                報表判讀與論文寫作範本（APA 第七版）
              </h2>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-bold">
            ★ 論文第四章直接套用核心
          </span>
        </div>

        {/* Simulated SPSS / Academic Three-Line HTML Table */}
        <div className="mb-6">
          <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            {reportAndApa.reportTitle}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            {reportAndApa.reportCaption}（點擊紅框標註數值可連動下方解讀卡）
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-300 dark:border-slate-700 shadow-sm">
            <table className="w-full text-xs sm:text-sm text-left spss-table bg-white dark:bg-slate-900">
              <thead className="border-t-2 border-b-2 border-slate-900 dark:border-slate-200 bg-slate-50 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 font-bold">
                <tr>
                  {reportAndApa.tableHeaders.map((th, idx) => (
                    <th key={idx} className="px-3.5 py-2.5 whitespace-nowrap">
                      {th}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 border-b-2 border-slate-900 dark:border-slate-200">
                {reportAndApa.tableRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    {row.map((cell, cIdx) => {
                      const isObj = typeof cell === 'object' && cell !== null;
                      if (!isObj) {
                        return (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-2.5 whitespace-nowrap ${
                              cIdx === 0 ? 'font-medium text-slate-900 dark:text-slate-100' : 'font-mono text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {cell}
                          </td>
                        );
                      }

                      const isSelected = activeHighlight === cell.highlightId;
                      return (
                        <td key={cIdx} className="px-3.5 py-2.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveHighlight(isSelected ? null : cell.highlightId)
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border-2 font-mono font-extrabold transition ${
                              isSelected
                                ? 'border-rose-600 bg-rose-600 text-white shadow-md scale-105'
                                : 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60'
                            }`}
                          >
                            <span>{cell.value}</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-sans font-bold bg-rose-600 text-white">
                              {cell.badge}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top 3 Key Highlights Breakdown */}
        <div className="mb-7">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-500" />
            報表最該看的 3 個關鍵數值解讀：
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {reportAndApa.keyHighlights.map((hl) => {
              const isSelected = activeHighlight === hl.id;
              return (
                <div
                  key={hl.id}
                  onClick={() => setActiveHighlight(isSelected ? null : hl.id)}
                  className={`cursor-pointer rounded-xl p-4 border-2 transition ${
                    isSelected
                      ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-rose-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-600 text-white">
                      重點 {hl.id}
                    </span>
                    <span className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                      {hl.value}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                    {hl.label}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {hl.rule}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* APA 7th Edition Thesis Writing Template */}
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 dark:from-slate-800/90 dark:via-slate-900 dark:to-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                📝 論文結果撰寫模板（嚴格符合 APA 第七版繁體中文學術規範）
              </span>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {reportAndApa.apaTemplate.context}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopyApa(reportAndApa.apaTemplate.templateText)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
            >
              {copiedApa ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedApa ? '已複製範本！可直接貼入 Word' : '一鍵複製論文段落範本'}
            </button>
          </div>

          <div className="rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-800 dark:text-slate-200 leading-loose whitespace-pre-line font-serif">
            {reportAndApa.apaTemplate.templateText}
          </div>

          {reportAndApa.apaTemplate.symbolGuide?.length > 0 && (
            <div className="mt-4 space-y-1.5">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                🔍 APA 第七版統計符號與小數點細節檢核：
              </div>
              {reportAndApa.apaTemplate.symbolGuide.map((sg, idx) => (
                <div key={idx} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 mr-1.5">
                    [{sg.symbol}]
                  </span>
                  {sg.rule}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
       * MODULE 5: 互動練習或情境小測驗
       * ===================================================================== */}
      <section id="mod-5" className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm scroll-mt-20">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Module 05 · Interactive Scenario Quiz
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                實戰情境小測驗（共 {quiz.length} 題，即時批改附詳解）
              </h2>
            </div>
          </div>
          {Object.keys(quizAnswers).length > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400"
            >
              清空重測
            </button>
          )}
        </div>

        <div className="space-y-6">
          {quiz.map((q, qIdx) => {
            const selectedIdx = quizAnswers[q.id];
            const hasAnswered = selectedIdx !== undefined;
            const isCorrect = selectedIdx === q.answerIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 bg-slate-50/50 dark:bg-slate-800/30"
              >
                <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-3 leading-relaxed">
                  Q{qIdx + 1}. {q.question}
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    let optionStyle =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-400';

                    if (hasAnswered) {
                      if (oIdx === q.answerIndex) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (oIdx === selectedIdx) {
                        optionStyle =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                      } else {
                        optionStyle =
                          'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                        }
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-3 ${optionStyle}`}
                      >
                        <span>
                          <strong className="font-mono mr-2">
                            {String.fromCharCode(65 + oIdx)}.
                          </strong>
                          {opt}
                        </span>
                        {hasAnswered && oIdx === q.answerIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {hasAnswered && oIdx === selectedIdx && oIdx !== q.answerIndex && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div
                    className={`mt-3.5 rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed border ${
                      isCorrect
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-200'
                        : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60 text-amber-950 dark:text-amber-200'
                    }`}
                  >
                    <strong className="font-bold block mb-1">
                      {isCorrect ? '🎉 答對了！教授解析：' : `💡 再想一下！正確答案為 (${String.fromCharCode(65 + q.answerIndex)})，教授解析：`}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Footer Action: Complete & Navigate */}
      <footer className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {prevNav && (
            <button
              type="button"
              onClick={() => onNavigate(prevNav.chapterId, prevNav.id)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              上一節：{prevNav.code}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => onToggleComplete(section.id)}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
              isCompleted
                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? '本節已完成' : '勾選完成本節'}
          </button>

          {nextNav && (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onToggleComplete(section.id, true);
                onNavigate(nextNav.chapterId, nextNav.id);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
            >
              <span>完成並前往 {nextNav.code}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
