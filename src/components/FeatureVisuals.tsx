export function DashboardStripVisual() {
  const columns = [
    {label: 'Total', color: 'bg-metric-all'},
    {label: 'Completed', color: 'bg-metric-done'},
    {label: 'Open', color: 'bg-metric-open'},
    {label: 'Due today', color: 'bg-metric-today'},
    {label: 'Overdue', color: 'bg-metric-overdue'},
    {label: 'Done rate', color: 'bg-metric-rate'},
  ];

  return (
    <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2" aria-hidden="true">
      {columns.map((col) => (
        <div
          key={col.label}
          className="overflow-hidden rounded-lg bg-dock-bg-deep border border-dock-border/70"
        >
          <div className={`h-1.5 w-full ${col.color}`} />
          <div className="px-2 py-2.5 text-center">
            <span className="block text-[11px] font-medium text-dock-muted leading-tight whitespace-nowrap truncate">
              {col.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function UpNextVisual() {
  const rows = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="mt-5 flex flex-col gap-1.5" aria-hidden="true">
      {rows.map((idx) => (
        <div
          key={idx}
          className="flex items-center gap-2.5 rounded-md bg-dock-bg-deep px-2.5 py-1.5"
        >
          <span className="w-4 text-[11px] font-mono tabular-nums text-dock-subtle">
            {idx}
          </span>
          <span
            className="h-1.5 rounded-full bg-[#cfc6e0]"
            style={{width: `${idx === 1 ? 74 : idx === 2 ? 64 : idx === 3 ? 68 : idx === 4 ? 54 : idx === 5 ? 60 : idx === 6 ? 48 : idx === 7 ? 58 : 44}%`}}
          />
          {idx === 1 && (
            <span className="ml-auto h-1.5 w-6 rounded-full bg-metric-today" />
          )}
        </div>
      ))}
    </div>
  );
}

export function AutoStatusVisual() {
  const statuses = [
    {label: 'Overdue', bar: 'bg-metric-overdue', width: 'w-8'},
    {label: 'Due today', bar: 'bg-metric-today', width: 'w-11'},
    {label: 'Upcoming', bar: 'bg-metric-all', width: 'w-14'},
    {label: 'Done', bar: 'bg-metric-done', width: 'w-10'},
  ];

  return (
    <div className="mt-5 space-y-2.5" aria-hidden="true">
      {statuses.map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between border-b border-dock-border/60 pb-2 last:border-b-0 last:pb-0"
        >
          <span className="text-xs text-dock-muted">{item.label}</span>
          <span className={`h-1.5 rounded-full ${item.bar} ${item.width}`} />
        </div>
      ))}
    </div>
  );
}

export function PriorityLevelsVisual() {
  const levels = [
    {label: 'High', color: 'bg-metric-overdue', segments: 3},
    {label: 'Medium', color: 'bg-metric-today', segments: 2},
    {label: 'Low', color: 'bg-metric-done', segments: 1},
  ];

  return (
    <div className="mt-5 space-y-3" aria-hidden="true">
      {levels.map((level) => (
        <div key={level.label} className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-dock-muted">{level.label}</span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`h-2 w-7 rounded-full ${
                  dot <= level.segments ? level.color : 'bg-dock-bg-deep'
                }`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function CategoryChartVisual() {
  const bars = [
    {open: 34, done: 32},
    {open: 52, done: 26},
    {open: 46, done: 14},
    {open: 28, done: 44},
  ];

  return (
    <div
      className="mt-5 rounded-xl bg-dock-bg-deep border border-dock-border/70 p-4"
      aria-hidden="true"
    >
      <div className="flex items-center justify-end gap-4 mb-3 text-[11px] text-dock-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-3.5 rounded-sm bg-metric-overdue" />
          Open
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-3.5 rounded-sm bg-metric-done" />
          Done
        </span>
      </div>
      <div className="space-y-2.5">
        {bars.map((bar, idx) => (
          <div key={idx} className="flex h-3 w-full overflow-hidden rounded-full bg-[#e3dced]">
            <div className="h-full bg-metric-overdue" style={{width: `${bar.open}%`}} />
            <div className="h-full bg-metric-done" style={{width: `${bar.done}%`}} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function NextSevenDaysVisual() {
  const days = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'];

  return (
    <div className="mt-5 grid grid-cols-7 gap-1.5" aria-hidden="true">
      {days.map((day, index) => (
        <div
          key={day}
          className={`flex flex-col items-center justify-center rounded-lg py-2.5 border ${
            index === 0
              ? 'bg-dock-yellow/35 border-dock-yellow text-dock-text'
              : 'bg-dock-bg-deep border-dock-border/80 text-dock-muted'
          }`}
        >
          <span className="text-[11px] font-mono tabular-nums font-semibold">{day}</span>
        </div>
      ))}
    </div>
  );
}

export function CapacityVisual() {
  return (
    <div className="mt-5" aria-hidden="true">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-xs text-dock-subtle">Task rows included</span>
        <span className="font-display text-lg font-bold tabular-nums text-dock-purple">200</span>
      </div>
      <div className="grid grid-cols-10 sm:grid-cols-[repeat(20,minmax(0,1fr))] gap-1">
        {Array.from({length: 20}).map((_, i) => (
          <span
            key={i}
            className={`h-2.5 rounded-sm ${i < 7 ? 'bg-metric-done' : 'bg-dock-bg-deep border border-dock-border/60'}`}
          />
        ))}
      </div>
    </div>
  );
}
