import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Lesson from './components/Lesson';
import QuestionBank from './components/QuestionBank';
import { LESSONS, LESSON_BY_SLUG } from './data/lessons';
import { useProgress } from './hooks/useProgress';
import { useQuizProgress } from './hooks/useQuizProgress';
import { useSearch } from './hooks/useSearch';
import { applyAndSaveTheme, getSavedTheme } from './utils/storage';
import { renderMathInContainer } from './utils/math';

function StudyGuideWorkspace({ mode = 'lesson' }) {
  const { slug } = useParams();
  const location = useLocation();
  const [theme, setTheme] = useState(() => getSavedTheme());
  const [mobileOpen, setMobileOpen] = useState(false);
  const appRootRef = useRef(null);

  useEffect(() => {
    applyAndSaveTheme(theme);
  }, [theme]);

  const validIds = LESSONS.map((l) => l.id);
  const { isCompleted, toggleComplete, completedCount, totalCount, percentage } = useProgress(
    LESSONS.length,
    validIds
  );

  const {
    answers,
    selectAnswer,
    clearAnswer,
    resetQuestions,
    resetAll,
    overallStats,
  } = useQuizProgress();

  const { query, setQuery, clearSearch, filteredLessons, inputRef } = useSearch(LESSONS);

  const activeLesson = mode === 'lesson' && slug ? LESSON_BY_SLUG[slug] || null : null;
  const activeIndex = activeLesson ? LESSONS.findIndex((l) => l.id === activeLesson.id) : -1;
  const prevLesson = activeIndex > 0 ? LESSONS[activeIndex - 1] : null;
  const nextLesson =
    activeIndex >= 0 && activeIndex < LESSONS.length - 1 ? LESSONS[activeIndex + 1] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const mainEl = appRootRef.current?.querySelector('main');
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname]);

  // Global KaTeX auto-render across all mounted and dynamically updated DOM subtrees
  useEffect(() => {
    const root = appRootRef.current;
    if (!root) return undefined;

    let scheduled = false;
    let observer = null;

    const runMathPass = () => {
      scheduled = false;
      if (!root) return;
      observer?.disconnect();
      try {
        renderMathInContainer(root);
      } finally {
        observer?.observe(root, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      }
    };

    runMathPass();

    observer = new MutationObserver(() => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(runMathPass);
      }
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer?.disconnect();
    };
  }, [location.pathname, location.search, mode]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div
      ref={appRootRef}
      className="h-screen flex overflow-visible lg:overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <Sidebar
        activeCategory={activeLesson?.category}
        query={query}
        onQueryChange={setQuery}
        onClearSearch={clearSearch}
        searchInputRef={inputRef}
        filteredLessons={filteredLessons}
        isCompleted={isCompleted}
        completedCount={completedCount}
        totalCount={totalCount}
        percentage={percentage}
        quizStats={overallStats}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {mode === 'quiz' ? (
        <QuestionBank
          answers={answers}
          onSelectAnswer={selectAnswer}
          onClearAnswer={clearAnswer}
          onResetQuestions={resetQuestions}
          onResetAll={resetAll}
          overallStats={overallStats}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
      ) : (
        <Lesson
          lesson={activeLesson}
          prevLesson={prevLesson}
          nextLesson={nextLesson}
          totalLessons={LESSONS.length}
          isCompleted={isCompleted}
          onToggleComplete={toggleComplete}
          quizAnswers={answers}
          onSelectQuizAnswer={selectAnswer}
          onClearQuizAnswer={clearAnswer}
          onResetQuizQuestions={resetQuestions}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
      )}
    </div>
  );
}

export default function App() {
  const firstSlug = LESSONS[0]?.slug || '';

  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/lesson/${firstSlug}`} replace />} />
      <Route path="/lesson/:slug" element={<StudyGuideWorkspace mode="lesson" />} />
      <Route path="/quiz" element={<StudyGuideWorkspace mode="quiz" />} />
      <Route path="*" element={<StudyGuideWorkspace mode="lesson" />} />
    </Routes>
  );
}
