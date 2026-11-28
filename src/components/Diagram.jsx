import { ArrowRight } from 'lucide-react';

const COLOR_MAP = {
  ac: 'var(--ac)',
  warn: 'var(--warn-bd)',
  info: 'var(--note-bd)',
  mu: 'var(--mu)',
};

function NodeCard({ label, sub, highlight }) {
  return (
    <div
      className="px-3 py-2 rounded-lg border text-center min-w-[115px] max-w-[220px]"
      style={{
        backgroundColor: highlight ? 'var(--ac2)' : 'var(--sf)',
        borderColor: highlight ? 'var(--ac)' : 'var(--bd)',
        color: 'var(--tx)',
      }}
    >
      <div className="text-xs font-semibold leading-snug">{label}</div>
      {sub && (
        <div className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--mu)' }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function TreeBranch({ node }) {
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  return (
    <div className="flex flex-col items-center">
      <NodeCard label={node.label} sub={node.sub} highlight={node.highlight} />
      {hasChildren && (
        <>
          <div className="w-px h-4" style={{ backgroundColor: 'var(--bd)' }} />
          <div className="relative flex flex-wrap justify-center gap-3 pt-3 border-t" style={{ borderColor: 'var(--bd)' }}>
            {node.children.map((child, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <TreeBranch node={child} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function MultiLevelBt({ spec }) {
  if (spec.root) {
    return (
      <div className="overflow-x-auto py-2 flex justify-center">
        <TreeBranch node={spec.root} />
      </div>
    );
  }

  const levels = spec.levels || [];
  const edges = spec.edges || [];

  return (
    <div className="space-y-4 overflow-x-auto py-2">
      {levels.map((levelNodes, levelIdx) => (
        <div key={levelIdx} className="space-y-2">
          <div className="flex flex-wrap justify-center gap-3">
            {levelNodes.map((node) => (
              <NodeCard
                key={node.id || node.label}
                label={node.label}
                sub={node.sub}
                highlight={node.highlight}
              />
            ))}
          </div>
          {levelIdx < levels.length - 1 && (
            <div className="flex flex-wrap justify-center gap-2 text-[11px]" style={{ color: 'var(--mu)' }}>
              {edges
                .filter((e) => levelNodes.some((n) => n.id === e.from))
                .map((e, eIdx) => {
                  const fromNode = levelNodes.find((n) => n.id === e.from);
                  const toNode = levels[levelIdx + 1].find((n) => n.id === e.to);
                  if (!fromNode || !toNode) return null;
                  return (
                    <span
                      key={eIdx}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded border"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--bd)' }}
                    >
                      <span>{fromNode.label}</span>
                      <ArrowRight className="w-3 h-3" style={{ color: 'var(--ac)' }} />
                      {e.label && (
                        <span className="font-semibold" style={{ color: 'var(--ac)' }}>
                          [{e.label}]
                        </span>
                      )}
                      <span>{toNode.label}</span>
                    </span>
                  );
                })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function GraphPlot({ spec }) {
  const width = spec.width || 480;
  const height = spec.height || 230;
  const pad = { top: 20, right: 24, bottom: 38, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  if (spec.axes) {
    const { xLabel = 'X', yLabel = 'Y', xMin = 0, xMax = 100, yMin = 0, yMax = 100 } = spec.axes;
    const xScale = (x) => pad.left + ((x - xMin) / (xMax - xMin || 1)) * plotW;
    const yScale = (y) => pad.top + plotH - ((y - yMin) / (yMax - yMin || 1)) * plotH;

    return (
      <div className="space-y-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-full h-auto block"
          role="img"
          aria-label={spec.title || 'Economic curve graph'}
        >
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const gx = pad.left + t * plotW;
            const gy = pad.top + (1 - t) * plotH;
            return (
              <g key={t}>
                <line
                  x1={gx}
                  y1={pad.top}
                  x2={gx}
                  y2={pad.top + plotH}
                  stroke="var(--bd)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <line
                  x1={pad.left}
                  y1={gy}
                  x2={pad.left + plotW}
                  y2={gy}
                  stroke="var(--bd)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={pad.left}
            y1={pad.top}
            x2={pad.left}
            y2={pad.top + plotH}
            stroke="var(--tx)"
            strokeWidth="1.5"
          />
          <line
            x1={pad.left}
            y1={pad.top + plotH}
            x2={pad.left + plotW}
            y2={pad.top + plotH}
            stroke="var(--tx)"
            strokeWidth="1.5"
          />

          {/* Axis Labels */}
          <text
            x={pad.left + plotW / 2}
            y={height - 8}
            textAnchor="middle"
            fontSize="11"
            fill="var(--mu)"
          >
            {xLabel}
          </text>
          <text
            x={14}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            fontSize="11"
            fill="var(--mu)"
            transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
          >
            {yLabel}
          </text>

          {/* Curves */}
          {(spec.curves || []).map((curve, idx) => {
            const pts = (curve.points || [])
              .map(([x, y]) => `${xScale(x).toFixed(1)},${yScale(y).toFixed(1)}`)
              .join(' ');
            const stroke = COLOR_MAP[curve.color] || 'var(--ac)';
            return (
              <polyline
                key={idx}
                fill="none"
                stroke={stroke}
                strokeWidth="2.2"
                strokeDasharray={curve.dashed ? '5 4' : undefined}
                points={pts}
              />
            );
          })}

          {/* Markers */}
          {(spec.markers || []).map((m, idx) => {
            const cx = xScale(m.x);
            const cy = yScale(m.y);
            const fill = COLOR_MAP[m.color] || 'var(--ac)';
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="4" fill={fill} stroke="var(--sf)" strokeWidth="1.5" />
                {m.label && (
                  <text
                    x={cx + 6}
                    y={cy - 6}
                    fontSize="10.5"
                    fontWeight="600"
                    fill="var(--tx)"
                  >
                    {m.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {Array.isArray(spec.curves) && spec.curves.some((c) => c.label) && (
          <div className="flex flex-wrap gap-3 justify-center text-xs">
            {spec.curves
              .filter((c) => c.label)
              .map((c, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5" style={{ color: 'var(--mu)' }}>
                  <span
                    className="inline-block w-4 h-0.5"
                    style={{
                      backgroundColor: COLOR_MAP[c.color] || 'var(--ac)',
                      borderTop: c.dashed ? '2px dashed' : undefined,
                    }}
                  />
                  <span>{c.label}</span>
                </span>
              ))}
          </div>
        )}
      </div>
    );
  }

  // Node-link graph
  const nodes = spec.nodes || [];
  const edges = spec.edges || [];
  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-full h-auto block"
      role="img"
      aria-label={spec.title || 'Graph diagram'}
    >
      <defs>
        <marker
          id="diag-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ac)" />
        </marker>
      </defs>

      {edges.map((edge, idx) => {
        const from = nodeById[edge.from];
        const to = nodeById[edge.to];
        if (!from || !to) return null;
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2;
        return (
          <g key={idx}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={edge.highlight ? 'var(--ac)' : 'var(--mu)'}
              strokeWidth={edge.highlight ? '2.2' : '1.5'}
              markerEnd={spec.directed !== false ? 'url(#diag-arrow)' : undefined}
            />
            {edge.weight && (
              <text
                x={midX}
                y={midY - 6}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="var(--tx)"
              >
                {edge.weight}
              </text>
            )}
          </g>
        );
      })}

      {nodes.map((node) => (
        <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
          <rect
            x="-48"
            y="-18"
            width="96"
            height="36"
            rx="8"
            fill={node.highlight ? 'var(--ac2)' : 'var(--sf)'}
            stroke={node.highlight ? 'var(--ac)' : 'var(--bd)'}
            strokeWidth="1.5"
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="600"
            fill="var(--tx)"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RenderDiagramSpec({ spec }) {
  if (!spec || typeof spec !== 'object') return null;

  switch (spec.type) {
    case 'dia':
      return (
        <div className="flex flex-wrap gap-4 items-stretch justify-center">
          {(spec.items || []).map((child, idx) => (
            <div
              key={idx}
              className="flex-1 min-w-[240px] p-3 rounded-lg border"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--bd)' }}
            >
              {child.title && (
                <div className="text-xs font-semibold mb-2 text-center" style={{ color: 'var(--tx)' }}>
                  {child.title}
                </div>
              )}
              <RenderDiagramSpec spec={child} />
            </div>
          ))}
        </div>
      );

    case 'tree':
      return (
        <div className="overflow-x-auto py-2 flex justify-center">
          {spec.root ? <TreeBranch node={spec.root} /> : null}
        </div>
      );

    case 'bt':
      return <MultiLevelBt spec={spec} />;

    case 'gr':
      return <GraphPlot spec={spec} />;

    case 'row':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 py-1">
          {(spec.items || []).map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <NodeCard label={item.label} sub={item.sub} highlight={item.highlight} />
              {idx < spec.items.length - 1 && (
                <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--ac)' }} />
              )}
            </div>
          ))}
        </div>
      );

    case 'ar':
      return (
        <div className="flex flex-wrap justify-center gap-2 py-1">
          {(spec.cells || []).map((cell, idx) => (
            <div
              key={idx}
              className="rounded-lg border overflow-hidden min-w-[110px]"
              style={{
                borderColor: cell.highlight ? 'var(--ac)' : 'var(--bd)',
                backgroundColor: cell.highlight ? 'var(--ac2)' : 'var(--sf)',
              }}
            >
              <div
                className="px-2.5 py-1 text-[10px] font-mono font-bold text-center border-b"
                style={{
                  borderColor: cell.highlight ? 'var(--ac)' : 'var(--bd)',
                  color: 'var(--ac)',
                }}
              >
                {cell.index}
              </div>
              <div className="px-2.5 py-2 text-xs font-medium text-center" style={{ color: 'var(--tx)' }}>
                {cell.value}
              </div>
            </div>
          ))}
        </div>
      );

    case 'stk': {
      const items =
        spec.direction === 'bottom-up' ? [...(spec.items || [])].reverse() : spec.items || [];
      return (
        <div className="flex flex-col items-center gap-1.5 py-1">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center w-full max-w-md">
              <div
                className="w-full px-3.5 py-2 rounded-lg border text-center"
                style={{
                  backgroundColor: item.highlight ? 'var(--ac2)' : 'var(--sf)',
                  borderColor: item.highlight ? 'var(--ac)' : 'var(--bd)',
                  color: 'var(--tx)',
                }}
              >
                <div className="text-xs font-semibold">{item.label}</div>
                {item.sub && (
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--mu)' }}>
                    {item.sub}
                  </div>
                )}
              </div>
              {idx < items.length - 1 && (
                <div className="text-xs leading-none py-0.5" style={{ color: 'var(--ac)' }}>
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }

    case 'mx':
    case 'figure': {
      if (spec.type === 'figure' && spec.variant === 'pre') {
        return (
          <pre
            className="m-0 p-3.5 rounded-lg border text-xs font-mono overflow-x-auto leading-relaxed"
            style={{
              backgroundColor: 'var(--code-bg)',
              borderColor: 'var(--bd)',
              color: 'var(--tx)',
            }}
          >
            {spec.text}
          </pre>
        );
      }

      const headers = spec.headers || [];
      const rows = spec.rows || [];
      return (
        <div className="overflow-x-auto">
          <table
            className="w-full text-xs border-collapse rounded-lg overflow-hidden border"
            style={{ borderColor: 'var(--bd)', backgroundColor: 'var(--sf)' }}
          >
            {headers.length > 0 && (
              <thead>
                <tr style={{ backgroundColor: 'var(--ac2)' }}>
                  {headers.map((h, hIdx) => (
                    <th
                      key={hIdx}
                      className="px-3 py-2 text-left font-semibold border-b"
                      style={{ borderColor: 'var(--bd)', color: 'var(--tx)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => {
                    const obj = typeof cell === 'object' && cell !== null ? cell : { text: cell };
                    return (
                      <td
                        key={cIdx}
                        className="px-3 py-2 border-b"
                        style={{
                          borderColor: 'var(--bd)',
                          backgroundColor: obj.highlight ? 'var(--ac2)' : 'transparent',
                          color: 'var(--tx)',
                        }}
                      >
                        {obj.text}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case 'arrows':
      return (
        <div className="space-y-2 py-1">
          {(spec.items || []).map((item, idx) => (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-center gap-2 p-2.5 rounded-lg border text-xs"
              style={{
                backgroundColor: item.highlight ? 'var(--ac2)' : 'var(--sf)',
                borderColor: item.highlight ? 'var(--ac)' : 'var(--bd)',
                color: 'var(--tx)',
              }}
            >
              <span className="font-semibold">{item.from}</span>
              <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--ac)' }} />
              <span className="font-semibold">{item.to}</span>
              {item.label && (
                <span
                  className="px-2 py-0.5 rounded text-[11px]"
                  style={{ backgroundColor: 'var(--bg)', color: 'var(--mu)' }}
                >
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}

export default function Diagram({ raw }) {
  let spec = null;
  let parseError = null;

  try {
    spec = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch (err) {
    parseError = err.message;
  }

  if (parseError || !spec) {
    return (
      <div
        className="my-5 p-4 rounded-xl border text-xs"
        style={{
          backgroundColor: 'var(--warn-bg)',
          borderColor: 'var(--warn-bd)',
          color: 'var(--tx)',
        }}
      >
        <strong>Diagram parse error:</strong> {parseError || 'Invalid diagram spec'}
      </div>
    );
  }

  return (
    <figure
      className="my-6 p-4 rounded-xl border"
      style={{
        backgroundColor: 'var(--sf)',
        borderColor: 'var(--bd)',
      }}
    >
      {spec.title && (
        <div
          className="text-xs font-semibold uppercase tracking-wider mb-3 text-center"
          style={{ color: 'var(--ac)' }}
        >
          {spec.title}
        </div>
      )}
      <RenderDiagramSpec spec={spec} />
      {spec.caption && (
        <figcaption className="mt-3 text-xs text-center" style={{ color: 'var(--mu)' }}>
          {spec.caption}
        </figcaption>
      )}
    </figure>
  );
}

