/** Small, honest pictures of how each product works. No screenshots of client data. */

export function ApprovalVisual() {
  const gate = (label: string, sub: string) => (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="text-[0.8rem] font-medium text-white/90">{label}</p>
      <p className="mt-1 text-[0.72rem] text-white/50">{sub}</p>
      <div className="mt-3 flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-6 w-6 rounded-full border ${i < 2 ? "border-[#7c86ff] bg-[#2f3bff]/40" : "border-white/15"}`} />
        ))}
      </div>
    </div>
  );
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <span className="text-[0.72rem] text-white/50">Template tag</span>
        <code className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[0.76rem] text-[#9aa2ff]">client.name</code>
        <span aria-hidden className="text-white/40">→</span>
        <span className="truncate text-[0.82rem] text-white/90">Acme Corp</span>
        <span className="ml-auto hidden whitespace-nowrap rounded-full bg-[#1f7a4d]/25 px-2.5 py-1 text-[0.7rem] text-[#7fd1a6] sm:inline">Checked at upload</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {gate("Gate 1 · Template", "Before anyone can use it")}
        {gate("Gate 2 · Document", "Only when a client needs it")}
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <span className="text-[0.8rem] text-white/80">Max 4 approvers per template</span>
        <span className="text-[0.8rem] font-medium text-white">PDF ready</span>
      </div>
    </div>
  );
}

export function ParallelVisual() {
  const rows = [
    { name: "Research", w: "w-[46%]" },
    { name: "Sentiment", w: "w-[38%]" },
    { name: "Financials", w: "w-[52%]" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-6">
      <div>
        <p className="label text-muted">Before · one after another</p>
        <div className="mt-3 space-y-2">
          {rows.map((r, i) => (
            <div key={r.name} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-[0.78rem] text-muted">{r.name}</span>
              <div className="relative h-3 flex-1 rounded-full bg-paper-deep">
                <span
                  className="absolute top-0 h-3 rounded-full bg-rule-strong"
                  style={{ left: `${i * 31}%`, width: "30%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="label text-mark">After · in parallel</p>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div key={r.name} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-[0.78rem] text-ink-soft">{r.name}</span>
              <div className="relative h-3 flex-1 rounded-full bg-paper-deep">
                <span className={`absolute left-0 top-0 h-3 rounded-full bg-mark ${r.w}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[0.85rem] text-ink-soft">A brief waits only for the slowest agent.</p>
    </div>
  );
}

export function BookingVisual() {
  const lanes = ["Machine", "Net 2", "Turf", "Coaching"];
  const hours = ["6", "7", "8", "9", "10", "11"];
  const booked: Record<string, number[]> = { Machine: [0, 1, 3, 4], "Net 2": [1, 2, 5], Turf: [0, 3, 4], Coaching: [0, 1] };
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="grid grid-cols-[4.2rem_repeat(4,1fr)] gap-1.5 text-[0.72rem] sm:grid-cols-[5.5rem_repeat(6,1fr)]">
        <span />
        {hours.map((h) => (
          <span key={h} className={`whitespace-nowrap text-center text-muted ${hours.indexOf(h) > 3 ? "hidden sm:block" : ""}`}>
            {h} PM
          </span>
        ))}
        {lanes.map((lane) => (
          <div key={lane} className="contents">
            <span className="self-center text-ink-soft">{lane}</span>
            {hours.map((h, i) => (
              <span
                key={h}
                className={`h-9 rounded-lg ${i > 3 ? "hidden sm:block" : ""} ${booked[lane].includes(i) ? "bg-ink" : "border border-dashed border-rule-strong"}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-4 text-[0.78rem] text-muted">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-ink" /> Booked
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-dashed border-rule-strong" /> Open
        </span>
      </div>
    </div>
  );
}
