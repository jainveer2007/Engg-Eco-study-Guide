import { FileText, ChevronRight } from 'lucide-react';
import { SOURCE_BY_FILENAME } from '../data/sources';
import { getSlideNotesForRefs } from '../data/slideNotes';

function formatRanges(ref) {
  if (Array.isArray(ref.ranges) && ref.ranges.length > 0) {
    return ref.ranges
      .map(([start, end]) => (start === end ? `p. ${start}` : `pp. ${start}–${end}`))
      .join(', ');
  }
  if (ref.start != null && ref.end != null) {
    return ref.start === ref.end ? `p. ${ref.start}` : `pp. ${ref.start}–${ref.end}`;
  }
  return 'All slides';
}

export default function SourceViewer({ sourceRefs = [] }) {
  if (!sourceRefs.length) return null;

  const notesByFile = getSlideNotesForRefs(sourceRefs);

  return (
    <section
      aria-label="Source files and slide notes"
      className="mt-10 pt-6 border-t space-y-3"
      style={{ borderColor: 'var(--bd)' }}
    >
      <div className="flex items-center gap-2">
        <FileText className="w-4 h-4" style={{ color: 'var(--ac)' }} />
        <h2
          className="font-serif-academic text-lg font-bold"
          style={{ color: 'var(--tx)' }}
        >
          Source Materials &amp; Extracted Slide Notes
        </h2>
      </div>

      <div className="space-y-2.5">
        {sourceRefs.map((ref, idx) => {
          const sourceMeta = SOURCE_BY_FILENAME[ref.file];
          const slideNotes = notesByFile[ref.file] || [];
          const rangeText = formatRanges(ref);

          return (
            <details
              key={`${ref.file}-${idx}`}
              className="group rounded-xl border overflow-hidden"
              style={{
                backgroundColor: 'var(--sf)',
                borderColor: 'var(--bd)',
              }}
            >
              <summary className="px-4 py-3 flex items-center justify-between gap-3 cursor-pointer list-none select-none">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ChevronRight
                    className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90"
                    style={{ color: 'var(--mu)' }}
                  />
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold truncate"
                      style={{ color: 'var(--tx)' }}
                    >
                      {ref.file}
                    </div>
                    <div className="text-xs truncate" style={{ color: 'var(--mu)' }}>
                      {ref.label || sourceMeta?.title}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="px-2 py-0.5 text-[11px] font-semibold rounded-md"
                    style={{
                      backgroundColor: 'var(--ac2)',
                      color: 'var(--ac)',
                    }}
                  >
                    {sourceMeta?.format || 'PDF'}
                  </span>
                  <span
                    className="px-2 py-0.5 text-[11px] font-mono rounded-md border"
                    style={{
                      borderColor: 'var(--bd)',
                      color: 'var(--mu)',
                    }}
                  >
                    {rangeText}
                  </span>
                </div>
              </summary>

              <div
                className="px-4 py-3 border-t space-y-2"
                style={{
                  borderColor: 'var(--bd)',
                  backgroundColor: 'var(--bg)',
                }}
              >
                {sourceMeta?.description && (
                  <p className="text-xs" style={{ color: 'var(--mu)' }}>
                    {sourceMeta.description} ({sourceMeta.slideCount} total pages)
                  </p>
                )}

                {slideNotes.length > 0 ? (
                  <ul className="space-y-1.5">
                    {slideNotes.map((entry) => (
                      <li
                        key={entry.slide}
                        className="text-xs p-2.5 rounded-lg border"
                        style={{
                          backgroundColor: 'var(--sf)',
                          borderColor: 'var(--bd)',
                        }}
                      >
                        <div className="font-semibold mb-0.5" style={{ color: 'var(--tx)' }}>
                          <span
                            className="font-mono mr-1.5"
                            style={{ color: 'var(--ac)' }}
                          >
                            Slide {entry.slide}:
                          </span>
                          {entry.title}
                        </div>
                        <div style={{ color: 'var(--mu)' }}>{entry.note}</div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs" style={{ color: 'var(--mu)' }}>
                    No individual slide notes indexed for this range.
                  </p>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

