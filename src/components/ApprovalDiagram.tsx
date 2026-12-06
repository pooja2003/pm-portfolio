type Step = { title: string; note: string; gate?: boolean };

const phases: { name: string; steps: Step[] }[] = [
  {
    name: "Set up a template",
    steps: [
      { title: "Upload template", note: "An admin adds a document with dynamic tags." },
      { title: "Validate tags", note: "Any invalid tag blocks the save." },
      { title: "Gate 1: template approval", note: "Manual or team-based, up to 4 approvers.", gate: true },
      { title: "Choose active version", note: "Several approved versions can coexist." },
    ],
  },
  {
    name: "Generate a document",
    steps: [
      { title: "Pick a record", note: "A user starts from any Salesforce record." },
      { title: "Generate", note: "Record data is merged and a PDF is produced." },
      { title: "Gate 2: document approval", note: "Only when the client needs this output reviewed.", gate: true },
      { title: "Released", note: "The document goes out." },
    ],
  },
];

/** QuillStudio's workflow: two phases, each with its own independent, optional approval gate. */
export default function ApprovalDiagram() {
  return (
    <figure className="border border-rule-strong bg-card p-5 sm:p-7">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="label text-muted">Template to released document</span>
        <span className="flex items-center gap-2 text-[0.8rem] text-muted">
          <span aria-hidden className="inline-block h-3 w-3 border border-dashed border-mark bg-mark-soft" />
          Optional gate, set per template type
        </span>
      </figcaption>

      <div className="mt-6 space-y-6">
        {phases.map((ph, pi) => (
          <div key={ph.name}>
            <p className="text-[0.88rem] font-medium">{ph.name}</p>
            <ol className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-0">
              {ph.steps.map((s, si) => {
                const n = phases.slice(0, pi).reduce((acc, x) => acc + x.steps.length, 0) + si + 1;
                return (
                  <li
                    key={s.title}
                    className={`px-3 py-3 sm:-ml-px sm:first:ml-0 ${
                      s.gate ? "relative z-10 border border-dashed border-mark bg-mark-soft/70" : "border border-ink/50 bg-paper"
                    }`}
                  >
                    <p className="label tabular text-muted">{String(n).padStart(2, "0")}</p>
                    <p className={`mt-1 text-[0.88rem] font-medium leading-snug ${s.gate ? "text-mark" : ""}`}>{s.title}</p>
                    <p className="mt-1 text-[0.8rem] leading-snug text-ink-soft">{s.note}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>

      <p className="mt-6 border-t border-rule pt-3 text-[0.8rem] leading-relaxed text-muted">
        A client can require both gates, either one, or neither. In design sessions, legal wanted control at gate 1 and
        operations at gate 2. Separate gates mean neither has to adopt the other&apos;s process.
      </p>
    </figure>
  );
}
