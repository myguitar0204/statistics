import React, { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap,
  Sun,
  Moon,
  Menu,
  X,
  BookOpen,
  Compass,
  Database,
} from 'lucide-react';
import { chapters, getAllSectionsFlat } from './data/chapters';
import Sidebar from './components/Sidebar';
import SectionViewer from './components/SectionViewer';
import DecisionTreeTool from './components/DecisionTreeTool';
import DatasetDownloadCenter from './components/DatasetDownloadCenter';

const STORAGE_KEYS = {
  COMPLETED: 'thesis_stats_completed_v1',
  THEME: 'thesis_stats_theme_v1',
  LAST_LOC: 'thesis_stats_last_loc_v1',
};

export default function App() {
  // Dark / Light mode
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  // Active Top View: 'course' | 'decision-tree' | 'datasets'
  const [activeView, setActiveView] = useState('course');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active Chapter & Section
  const [location, setLocation] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_LOC) || 'null');
      if (saved?.chapterId && saved?.sectionId) return saved;
    } catch {
      // ignore
    }
    return { chapterId: 'ch01', sectionId: '1-1' };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_LOC, JSON.stringify(location));
    } catch {
      // ignore
    }
  }, [location]);

  // Completed Section IDs stored in localStorage
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  const handleToggleComplete = (secId, forceTrue = false) => {
    setCompletedIds((prev) => {
      if (forceTrue) {
        return prev.includes(secId) ? prev : [...prev, secId];
      }
      return prev.includes(secId)
        ? prev.filter((id) => id !== secId)
        : [...prev, secId];
    });
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
  };

  const handleNavigateSection = (chapterId, sectionId) => {
    setLocation({ chapterId, sectionId });
    setActiveView('course');
    setMobileMenuOpen(false);
  };

  const flatSections = useMemo(() => getAllSectionsFlat(), []);

  const { currentChapter, currentSection, prevNav, nextNav } = useMemo(() => {
    const ch = chapters.find((c) => c.id === location.chapterId) || chapters[0];
    const sec = ch.sections.find((s) => s.id === location.sectionId) || ch.sections[0];
    const flatIdx = flatSections.findIndex((f) => f.id === sec.id);

    return {
      currentChapter: ch,
      currentSection: sec,
      prevNav: flatIdx > 0 ? flatSections[flatIdx - 1] : null,
      nextNav: flatIdx >= 0 && flatIdx < flatSections.length - 1 ? flatSections[flatIdx + 1] : null,
    };
  }, [location, flatSections]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="切換章節目錄"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveView('course')}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                論文統計實戰互動學習網
              </div>
              <div className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                SPSS &amp; AMOS 導向 · APA 第七版論文寫作範本 · 16 章完整系統
              </div>
            </div>
          </button>
        </div>

        {/* Center / Right Navigation Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveView('course')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeView === 'course'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>16 章教材</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('decision-tree')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeView === 'decision-tree'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>統計決策樹</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('datasets')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeView === 'datasets'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span className="hidden md:inline">模擬資料集下載</span>
              <span className="md:hidden">資料集</span>
            </button>
          </nav>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            title={darkMode ? '切換為淺色模式' : '切換為深色模式'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content Shell */}
      <div className="flex-1 flex relative">
        {/* Desktop Persistent Sidebar */}
        <div className="hidden lg:block w-80 shrink-0 h-[calc(100vh-4rem)] sticky top-16">
          <Sidebar
            chapters={chapters}
            activeChapterId={currentChapter.id}
            activeSectionId={currentSection.id}
            completedIds={completedIds}
            onSelectSection={handleNavigateSection}
            onToggleComplete={handleToggleComplete}
            onResetProgress={handleResetProgress}
          />
        </div>

        {/* Mobile Drawer Sidebar */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 w-80 max-w-[85vw] h-full">
              <Sidebar
                chapters={chapters}
                activeChapterId={currentChapter.id}
                activeSectionId={currentSection.id}
                completedIds={completedIds}
                onSelectSection={handleNavigateSection}
                onToggleComplete={handleToggleComplete}
                onResetProgress={handleResetProgress}
              />
            </div>
          </div>
        )}

        {/* Active View Content Area */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          {activeView === 'course' && (
            <SectionViewer
              chapter={currentChapter}
              section={currentSection}
              isCompleted={completedIds.includes(currentSection.id)}
              onToggleComplete={handleToggleComplete}
              prevNav={prevNav}
              nextNav={nextNav}
              onNavigate={handleNavigateSection}
            />
          )}

          {activeView === 'decision-tree' && (
            <DecisionTreeTool onNavigateSection={handleNavigateSection} />
          )}

          {activeView === 'datasets' && <DatasetDownloadCenter />}
        </main>
      </div>
    </div>
  );
}
