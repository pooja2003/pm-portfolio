const agents = ["Company research", "Public sentiment", "Financial signals"];

/**
 * Before and after for StratumAI's orchestration change.
 * Before and after are drawn to illustrate the shape of the change only. The saving has not been measured.
 */
export default function ParallelDiagram() {
  return (
    <figure className="border border-rule-strong bg-card p-5 sm:p-7">
      <figcaption className="label text-muted">Orchestration, before and after</figcaption>

      <div className="mt-6 space-y-8">
        <div>
          <p className="text-[0.88rem] font-medium">Before: each agent waits for the previous one</p>
          <div className="mt-3 flex h-9 w-full items-stretch" role="img" aria-label="Three research agents run one after another, then the writer agent runs.">
            {agents.map((a) => (
              <div key={a} className="flex w-[30%] items-center border border-ink/70 bg-paper-deep px-2 text-[0.7rem] leading-tight text-ink-soft sm:text-[0.78rem]">
                <span className="truncate">{a}</span>
              </div>
            ))}
            <div className="flex w-[10%] items-center justify-center bg-ink text-[0.7rem] text-paper">Writer</div>
          </div>
        </div>

        <div>
          <p className="text-[0.88rem] font-medium">After: the three run at the same time</p>
          <div className="mt-3 flex w-full items-stretch" role="img" aria-label="Three research agents run at the same time, then the writer agent runs. A brief waits only for the slowest agent.">
            <div className="flex w-[32%] flex-col gap-1">
              {agents.map((a) => (
                <div key={a} className="flex h-7 items-center border border-ink/70 bg-paper-deep px-2 text-[0.7rem] leading-tight text-ink-soft sm:text-[0.78rem]">
                  <span className="truncate">{a}</span>
                </div>
              ))}
            </div>
            <div className="flex w-[10%] items-center justify-center bg-ink text-[0.7rem] text-paper">Writer</div>
            <div className="flex flex-1 items-center pl-3">
              <span className="label text-mark">Waits only for the slowest</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 border-t border-rule pt-3 text-[0.8rem] leading-relaxed text-muted">
        Bar lengths are illustrative, not measured. The writer still runs last, because it needs all three findings.
      </p>
    </figure>
  );
}
