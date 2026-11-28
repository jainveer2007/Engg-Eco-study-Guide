export default function Progress({ completedCount, totalCount, percentage }) {
  return (
    <div
      className="p-3 rounded-lg border"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--bd)',
      }}
    >
      <div className="flex items-center justify-between text-xs font-medium mb-1.5">
        <span style={{ color: 'var(--tx)' }}>
          {completedCount} / {totalCount} lessons
        </span>
        <span style={{ color: 'var(--ac)' }}>{percentage}%</span>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--ac2)' }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
            backgroundColor: 'var(--ac)',
          }}
        />
      </div>
    </div>
  );
}

