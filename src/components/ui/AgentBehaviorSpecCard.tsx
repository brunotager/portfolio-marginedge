const AGENT_SPECS = [
  {
    agent: "Brainstorm Agent",
    rule: '"You do not build; you define."',
    behavior:
      "Scopes the agent to one tool (ask_question) and gates plan handoff behind explicit user confirmation.",
  },
  {
    agent: "Interview Analysis Agent",
    rule: '"Do not infer ARR or create numbers."',
    behavior:
      "Blocks hallucinated revenue figures by falling back to deterministic 1 to 3 severity scoring when ARR data is missing.",
  },
  {
    agent: "User Interview Agent",
    rule: '"If interrupted, stop immediately and listen."',
    behavior:
      "Pairs natural spoken TTS pacing with mirrored on-screen captions, instant interruption handling, and calm safety exits.",
  },
];

export function AgentBehaviorSpecCard({ className = "mt-4" }: { className?: string }) {
  return (
    <figure className={`w-full rounded-[12px] border border-border-dark bg-[#F0EEE9] overflow-hidden ${className}`}>
      <figcaption className="px-4 py-2.5 border-b border-border-dark bg-border-light/80 flex items-center justify-between gap-4">
        <span className="font-mono text-[12px] font-semibold text-brand-text/80 tracking-wide">
          agent-behavior-spec.json
        </span>
        <span className="text-[12px] font-medium text-brand-text/65">
          System Prompts &amp; Guardrails
        </span>
      </figcaption>

      {/* Desktop / Tablet Table */}
      <div className="hidden sm:block w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-dark text-[12px] uppercase tracking-wider text-brand-text/65 font-semibold">
              <th scope="col" className="px-4 py-3 w-[24%]">Agent</th>
              <th scope="col" className="px-4 py-3 w-[34%]">Verbatim System Rule</th>
              <th scope="col" className="px-4 py-3 w-[42%]">Behavior Enforced</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-dark/70 text-[14px] leading-[21px]">
            {AGENT_SPECS.map((spec) => (
              <tr key={spec.agent} className="align-top">
                <th scope="row" className="px-4 py-3.5 font-semibold text-brand-text">
                  {spec.agent}
                </th>
                <td className="px-4 py-3.5 font-mono text-[13px] text-brand-accent-dark font-medium">
                  {spec.rule}
                </td>
                <td className="px-4 py-3.5 text-brand-text/80">
                  {spec.behavior}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <ul className="sm:hidden divide-y divide-border-dark/70 text-[14px] leading-[21px]">
        {AGENT_SPECS.map((spec) => (
          <li key={spec.agent} className="px-4 py-3.5 flex flex-col gap-1.5">
            <div className="font-semibold text-brand-text">{spec.agent}</div>
            <div className="font-mono text-[13px] text-brand-accent-dark font-medium">
              {spec.rule}
            </div>
            <div className="text-brand-text/80">{spec.behavior}</div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
