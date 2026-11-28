import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { filterLessons } from '../utils/search';

/**
 * Manage search query, filtered lessons, and '/' keyboard shortcut.
 * @param {Array} lessons
 */
export function useSearch(lessons) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredLessons = useMemo(() => filterLessons(lessons, query), [lessons, query]);

  const clearSearch = useCallback(() => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || event.target?.isContentEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    query,
    setQuery,
    clearSearch,
    filteredLessons,
    inputRef,
  };
}

