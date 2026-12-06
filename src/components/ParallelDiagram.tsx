const agents = ["Company research", "Public sentiment", "Financial signals"];

/**
 * Before and after for StratumAI's orchestration change.
 * The total length of the "after" row is drawn at 42% of the "before" row, matching the measured 58% reduction.
 * Individual bar lengths are illustrative.
 */
export default function ParallelDiagram() {
  return (
    <figure className="border border-rule-strong bg-card p-5 sm:p-7">
      <figcaption className="label text-muted">Orchestration, before and after</figcaption>

      <div className="mt-6 space-y-8">
        <div>
          <p className="text-[0.88rem] font-medium">Before: agents wait for each other</p>
          <div className="mt-3 flex h-9 w-full items-stretch" role="img" aria-label="Three agents run one after another, then the results are merged.">
            {agents.map((a) => (
              <div key={a} className="flex w-[30%] items-center border border-ink/70 bg-paper-deep px-2 text-[0.7rem] leading-tight text-ink-soft sm:text-[0.78rem]">
                <span className="truncate">{a}</span>
              </div>
            ))}
            <div className="flex w-[10%] items-center justify-center bg-ink text-[0.7rem] text-paper">Merge</div>
          </div>
        </div>

        <div>
          <p className="text-[0.88rem] font-medium">After: independent agents run at the same time</p>
          <div className="mt-3 flex w-full items-stretch" role="img" aria-label="Three agents run at the same time, then the results are merged. Total time is 58 percent shorter.">
            <div className="flex w-[32%] flex-col gap-1">
              {agents.map((a) => (
                <div key={a} className="flex h-7 items-center border border-ink/70 bg-paper-deep px-2 text-[0.7rem] leading-tight text-ink-soft sm:text-[0.78rem]">
                  <span className="truncate">{a}</span>
                </div>
              ))}
            </div>
            <div className="flex w-[10%] items-center justify-center bg-ink text-[0.7rem] text-paper">Merge</div>
            <div className="flex flex-1 items-center pl-3">
              <span className="label text-mark">58% less waiting</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 border-t border-rule pt-3 text-[0.8rem] leading-relaxed text-muted">
        Total length of the second row matches the measured result across 50 queries. Individual bar lengths are
        illustrative. Agents with a real dependency on another agent still run in sequence.
      </p>
    </figure>
  );
}
