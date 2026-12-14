import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  Lock,
  Award,
  RotateCcw,
} from 'lucide-react';

export default function Sidebar({
  chapters,
  activeChapterId,
  activeSectionId,
  completedIds,
  onSelectSection,
  onToggleComplete,
  onResetProgress,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedChs, setExpandedChs] = useState(() => {
    const init = {};
    chapters.forEach((ch) => {
      init[ch.id] = ch.id === 'ch01' || ch.id === activeChapterId;
    });
    return init;
  });

  const handleExpandAll = (expand) => {
    const next = {};
    chapters.forEach((ch) => {
      next[ch.id] = expand;
    });
    setExpandedChs(next);
  };

  const toggleExpand = (chId) => {
    setExpandedChs((prev) => ({ ...prev, [chId]: !prev[chId] }));
  };

  const stats = useMemo(() => {
    let readyTotal = 0;
    let readyDone = 0;
    let allTotal = 0;
    let allDone = 0;

    chapters.forEach((ch) => {
      ch.sections.forEach((sec) => {
        allTotal += 1;
        const done = completedIds.includes(sec.id);
        if (done) allDone += 1;
        if (sec.status === 'ready') {
          readyTotal += 1;
          if (done) readyDone += 1;
        }
      });
    });

    return {
      readyTotal,
      readyDone,
      readyPct: readyTotal ? Math.round((readyDone / readyTotal) * 100) : 0,
      allTotal,
      allDone,
      allPct: allTotal ? Math.round((allDone / allTotal) * 100) : 0,
    };
  }, [chapters, completedIds]);

  const filteredChapters = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return chapters;
    return chapters
      .map((ch) => {
        const chMatch =
          ch.title.toLowerCase().includes(q) || ch.number.includes(q);
        const matchedSections = ch.sections.filter(
          (s) =>
            s.title.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
        );
        if (chMatch) return ch;
        if (matchedSections.length > 0) {
          return { ...ch, sections: matchedSections };
        }
        return null;
      })
      .filter(Boolean);
  }, [chapters, searchTerm]);

  return (
    <aside className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 select-none">
      {/* Learning Progress Card */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
            <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>學習進度追蹤（自動儲存）</span>
          </div>
          {stats.allDone > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              title="重置學習進度"
              className="text-[11px] text-slate-400 hover:text-rose-500 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              重置
            </button>
          )}
        </div>

        {/* Full 16 Chapters Complete Progress */}
        <div>
          <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
            <span>全 16 章（56 單元）學習總進度</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              {stats.allDone} / {stats.allTotal} ({stats.allPct}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${stats.allPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              ✓ Ch01～Ch16 全教材已開放
            </span>
            <div className="space-x-2">
              <button
                type="button"
                onClick={() => handleExpandAll(true)}
                className="hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                全部展開
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleExpandAll(false)}
                className="hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                全部收合
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Filter */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-800">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜尋章節或統計方法（如：信度、卡方）"
            className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 outline-none text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* 16 Chapters Scrollable List */}
      <nav className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
        {filteredChapters.map((ch) => {
          const isExpanded = searchTerm.trim() ? true : !!expandedChs[ch.id];
          const isCurrentCh = ch.id === activeChapterId;
          const chDoneCount = ch.sections.filter((s) =>
            completedIds.includes(s.id)
          ).length;

          return (
            <div
              key={ch.id}
              className={`rounded-xl border transition ${
                isCurrentCh
                  ? 'border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/30 dark:bg-indigo-950/20'
                  : 'border-transparent'
              }`}
            >
              {/* Chapter Header */}
              <button
                type="button"
                onClick={() => toggleExpand(ch.id)}
                className="w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                      ch.status === 'ready'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Ch{ch.number}
                  </span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {ch.title}
                  </span>
                </div>

                {ch.status === 'ready' ? (
                  <span className="text-[10px] font-mono font-semibold text-slate-400 shrink-0">
                    {chDoneCount}/{ch.sections.length}
                  </span>
                ) : (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 shrink-0">
                    待擴充
                  </span>
                )}
              </button>

              {/* Section Items */}
              {isExpanded && (
                <div className="pl-4 pr-1.5 pb-2 pt-0.5 space-y-0.5">
                  {ch.sections.map((sec) => {
                    const isSelected = sec.id === activeSectionId;
                    const isDone = completedIds.includes(sec.id);

                    return (
                      <div
                        key={sec.id}
                        className={`group flex items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-xs transition ${
                          isSelected
                            ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectSection(ch.id, sec.id)}
                          className="flex-1 text-left flex items-center gap-2 min-w-0"
                        >
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              isSelected
                                ? 'text-indigo-100'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {sec.code}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </button>

                        {sec.status === 'ready' ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleComplete(sec.id);
                            }}
                            title={isDone ? '取消完成標記' : '勾選標記為已完成'}
                            className="shrink-0 p-0.5 rounded hover:scale-110 transition"
                          >
                            {isDone ? (
                              <CheckCircle2
                                className={`w-4 h-4 ${
                                  isSelected ? 'text-emerald-300' : 'text-emerald-500'
                                }`}
                              />
                            ) : (
                              <Circle
                                className={`w-4 h-4 ${
                                  isSelected
                                    ? 'text-indigo-200'
                                    : 'text-slate-300 dark:text-slate-600 group-hover:text-slate-400'
                                }`}
                              />
                            )}
                          </button>
                        ) : (
                          <Lock
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isSelected ? 'text-indigo-200' : 'text-slate-300 dark:text-slate-700'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
