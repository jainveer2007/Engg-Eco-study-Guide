import { Search as SearchIcon, X } from 'lucide-react';

export default function Search({
  query,
  onChange,
  onClear,
  inputRef,
  resultCount,
  totalCount,
}) {
  return (
    <div className="space-y-1.5">
      <div className="relative flex items-center">
        <SearchIcon
          className="w-4 h-4 absolute left-3 pointer-events-none"
          style={{ color: 'var(--mu)' }}
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search topics, keywords..."
          aria-label="Search lessons"
          className="w-full pl-9 pr-9 py-2 text-sm rounded-lg border outline-none transition-colors"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--bd)',
            color: 'var(--tx)',
          }}
        />
        {query ? (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2.5 p-0.5 rounded hover:opacity-80 cursor-pointer"
            style={{ color: 'var(--mu)' }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <kbd
            className="absolute right-2.5 px-1.5 py-0.5 text-[11px] font-mono rounded border pointer-events-none"
            style={{
              backgroundColor: 'var(--sf)',
              borderColor: 'var(--bd)',
              color: 'var(--mu)',
            }}
          >
            /
          </kbd>
        )}
      </div>
      {query.trim() !== '' && (
        <p className="text-xs px-0.5" style={{ color: 'var(--mu)' }}>
          Showing {resultCount} of {totalCount} lessons
        </p>
      )}
    </div>
  );
}

