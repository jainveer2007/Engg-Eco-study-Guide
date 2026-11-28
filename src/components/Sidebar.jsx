import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  ClipboardCheck,
  X,
} from 'lucide-react';
import { CURRICULUM_CATEGORIES } from '../data/curriculum';
import { LESSON_BY_ID, LESSONS } from '../data/lessons';
import { SOURCES } from '../data/sources';
import { getTotalSlideNoteCount } from '../data/slideNotes';
import { TOTAL_QUESTION_COUNT } from '../data/questions';
import Search from './Search';
import Progress from './Progress';

export default function Sidebar({
  activeCategory,
  query,
  onQueryChange,
  onClearSearch,
  searchInputRef,
  filteredLessons,
  isCompleted,
  completedCount,
  totalCount,
  percentage,
  quizStats,
  mobileOpen,
  onCloseMobile,
}) {
  const [expandedCategories, setExpandedCategories] = useState(() => {
    const initial = {};
    for (const cat of CURRICULUM_CATEGORIES) {
      initial[cat.id] = true;
    }
    return initial;
  });

  useEffect(() => {
    if (activeCategory) {
      setExpandedCategories((prev) => ({ ...prev, [activeCategory]: true }));
    }
  }, [activeCategory]);

  const toggleCategory = (catId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const filteredIdSet = new Set(filteredLessons.map((l) => l.id));
  const isSearching = query.trim() !== '';
  const totalSlideNotes = getTotalSlideNoteCount();

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-80 max-w-[85vw] flex flex-col border-r transition-transform duration-200 md:static md:translate-x-0 md:shrink-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          backgroundColor: 'var(--sf)',
          borderColor: 'var(--bd)',
        }}
      >
        {/* Brand Header */}
        <div
          className="px-4 py-4 border-b flex items-start justify-between gap-2"
          style={{ borderColor: 'var(--bd)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--ac2)', color: 'var(--ac)' }}
            >
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div
                className="text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--ac)' }}
              >
                MEE2003 · Study Guide
              </div>
              <h1
                className="font-serif-academic text-base font-bold truncate"
                style={{ color: 'var(--tx)' }}
              >
                Engineering Economics
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="md:hidden p-1.5 rounded-lg border cursor-pointer"
            style={{
              borderColor: 'var(--bd)',
              color: 'var(--mu)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Progress */}
        <div
          className="px-4 py-3 space-y-3 border-b"
          style={{ borderColor: 'var(--bd)' }}
        >
          <Search
            query={query}
            onChange={onQueryChange}
            onClear={onClearSearch}
            inputRef={searchInputRef}
            resultCount={filteredLessons.length}
            totalCount={LESSONS.length}
          />
          <Progress
            completedCount={completedCount}
            totalCount={totalCount}
            percentage={percentage}
          />
        </div>

        {/* Expandable Curriculum Categories */}
        <nav
          aria-label="Curriculum navigation"
          className="flex-1 overflow-y-auto px-3 py-3 space-y-2"
        >
          <NavLink
            to="/quiz"
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[var(--ac2)] text-[var(--ac)] border-[var(--ac)]'
                  : 'bg-[var(--bg)] text-[var(--tx)] border-[var(--bd)] hover:border-[var(--ac)] hover:text-[var(--ac)]'
              }`
            }
          >
            <span className="flex items-center gap-2 min-w-0">
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">Practice Question Bank</span>
            </span>
            <span className="px-2 py-0.5 text-[11px] font-mono rounded-full border border-[var(--bd)] bg-[var(--sf)] text-[var(--mu)] shrink-0">
              {quizStats?.answeredCount > 0
                ? `${quizStats.correctCount}/${quizStats.totalCount}`
                : `${TOTAL_QUESTION_COUNT} Qs`}
            </span>
          </NavLink>

          {filteredLessons.length === 0 ? (
            <div
              className="px-3 py-6 text-center text-sm rounded-lg border"
              style={{
                borderColor: 'var(--bd)',
                color: 'var(--mu)',
              }}
            >
              No lessons matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            CURRICULUM_CATEGORIES.map((category) => {
              const matchingSubs = category.subcategories
                .map((sub) => ({
                  ...sub,
                  lessons: sub.lessonIds
                    .map((id) => LESSON_BY_ID[id])
                    .filter((l) => l && filteredIdSet.has(l.id)),
                }))
                .filter((sub) => sub.lessons.length > 0);

              if (matchingSubs.length === 0) return null;

              const isExpanded = isSearching || Boolean(expandedCategories[category.id]);

              return (
                <div
                  key={category.id}
                  className="rounded-lg border overflow-hidden"
                  style={{ borderColor: 'var(--bd)' }}
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isExpanded}
                    className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                    style={{ backgroundColor: 'var(--bg)' }}
                  >
                    <div className="min-w-0">
                      <div
                        className="text-[10px] font-semibold tracking-wider uppercase"
                        style={{ color: 'var(--ac)' }}
                      >
                        {category.co}
                      </div>
                      <div
                        className="text-xs font-semibold truncate"
                        style={{ color: 'var(--tx)' }}
                      >
                        {category.label}
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--mu)' }} />
                    ) : (
                      <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--mu)' }} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="py-1.5 px-1.5 space-y-2" style={{ backgroundColor: 'var(--sf)' }}>
                      {matchingSubs.map((sub) => (
                        <div key={sub.id} className="space-y-0.5">
                          <div
                            className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide"
                            style={{ color: 'var(--mu)' }}
                          >
                            {sub.label}
                          </div>
                          {sub.lessons.map((lesson) => {
                            const completed = isCompleted(lesson.id);
                            return (
                              <NavLink
                                key={lesson.id}
                                to={`/lesson/${lesson.slug}`}
                                onClick={onCloseMobile}
                                className="flex items-start gap-2 px-2 py-1.5 rounded-md text-xs transition-colors"
                                style={({ isActive }) => ({
                                  backgroundColor: isActive ? 'var(--ac2)' : 'transparent',
                                  color: isActive ? 'var(--ac)' : 'var(--tx)',
                                  fontWeight: isActive ? 600 : 400,
                                })}
                              >
                                <span className="mt-0.5 shrink-0">
                                  {completed ? (
                                    <CheckCircle2
                                      className="w-3.5 h-3.5"
                                      style={{ color: 'var(--ac)' }}
                                    />
                                  ) : (
                                    <Circle
                                      className="w-3.5 h-3.5"
                                      style={{ color: 'var(--mu)' }}
                                    />
                                  )}
                                </span>
                                <span className="leading-snug min-w-0">
                                  <span
                                    className="font-mono text-[11px] mr-1.5"
                                    style={{ color: 'var(--mu)' }}
                                  >
                                    {lesson.number}
                                  </span>
                                  <span>{lesson.title}</span>
                                </span>
                              </NavLink>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>

        {/* Summary Footer */}
        <div
          className="px-4 py-3 border-t text-[11px] flex flex-wrap items-center justify-between gap-x-2 gap-y-1"
          style={{
            borderColor: 'var(--bd)',
            backgroundColor: 'var(--bg)',
            color: 'var(--mu)',
          }}
        >
          <span>{LESSONS.length} lessons</span>
          <span>·</span>
          <span>{SOURCES.length} sources</span>
          <span>·</span>
          <span>{totalSlideNotes} notes</span>
          <span>·</span>
          <span>{TOTAL_QUESTION_COUNT} questions</span>
        </div>
      </aside>
    </>
  );
}

