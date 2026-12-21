const REVENUE_SHIFT_ROWS = [
  {
    year: "2024",
    phase: "Launch",
    direct: 32.3,
    doordash: 51.6,
    manual: 16.1,
    automated: "83.9%",
    highlightAutomated: false,
  },
  {
    year: "2025",
    phase: "Year 1",
    direct: 44.2,
    doordash: 46.1,
    manual: 9.7,
    automated: "90.3%",
    highlightAutomated: false,
  },
  {
    year: "2026",
    phase: "Year 2",
    direct: 44.3,
    doordash: 46.2,
    manual: 9.4,
    automated: "90.6%",
    highlightAutomated: true,
  },
];

const TICKS = [0, 25, 50, 75, 100];

export function CometRevenueChart({ className = "mb-10" }: { className?: string }) {
  return (
    <figure className={`w-full relative overflow-x-clip pt-2 pb-2 ${className}`}>
      {/* Header — flush left with text column */}
      <div className="mb-6">
        <h3 className="text-[20px] md:text-[24px] leading-[28px] md:leading-[32px] font-bold text-brand-text">
          Off-Premise Revenue Shift (2024 to 2026)
        </h3>
        <p className="text-[15px] md:text-[16px] leading-[22px] md:leading-[24px] text-brand-text/70 mt-1">
          Share of off-premise net sales across the same 45-day peak window (Nov 1 to Dec 15)
        </p>
      </div>

      {/* Accessible data table wrapped in block-level sr-only container so CSS table layout never expands page scroll width */}
      <div className="sr-only">
        <table>
          <caption>
            Off-Premise Revenue Shift (2024 to 2026): Share of off-premise net sales across the Nov 1 to Dec 15 peak window. Direct Online Ordering grew +30.9% in sales, DoorDash fell -14.6%, and Manual Host Orders dropped -44.4%.
          </caption>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Direct Online Ordering</th>
              <th scope="col">DoorDash</th>
              <th scope="col">Manual Host Orders</th>
              <th scope="col">Automated Share</th>
            </tr>
          </thead>
          <tbody>
            {REVENUE_SHIFT_ROWS.map((row) => (
              <tr key={row.year}>
                <th scope="row">{`${row.year} (${row.phase})`}</th>
                <td>{`${row.direct}%`}</td>
                <td>{`${row.doordash}%`}</td>
                <td>{`${row.manual}%`}</td>
                <td>{row.automated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Visual Chart */}
      <div aria-hidden="true" className="w-full">
        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-5 text-[13px] md:text-[14px] leading-[20px] font-medium text-brand-text">
          <div className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-[2px] bg-[#1B4332] shrink-0" />
            <span>Direct Online Ordering (+30.9% sales)</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-[2px] bg-[#56616B] shrink-0" />
            <span>DoorDash (-14.6% sales)</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-[2px] bg-[#DDD9D0] border border-brand-text/15 shrink-0" />
            <span>Manual Host Orders (-44.4% sales)</span>
          </div>
        </div>

        {/* Column Header for Automated Share */}
        <div className="flex items-end w-full mb-2">
          <div className="w-[48px] sm:w-[60px] shrink-0 pr-3 sm:pr-4" />
          <div className="flex-1 min-w-0" />
          <div className="w-[68px] sm:w-[88px] shrink-0 ml-3 sm:ml-5 pl-3 sm:pl-5 text-center text-[11px] sm:text-[12px] leading-[14px] font-semibold text-brand-text/65">
            Automated
            <br />
            Share
          </div>
        </div>

        {/* Plot Area */}
        <div className="flex items-stretch w-full">
          {/* Y-Axis Labels */}
          <div className="w-[48px] sm:w-[60px] shrink-0 pr-3 sm:pr-4 flex flex-col justify-between py-2">
            {REVENUE_SHIFT_ROWS.map((row) => (
              <div key={row.year} className="h-12 sm:h-14 flex flex-col justify-center text-right">
                <div className="text-[15px] sm:text-[18px] font-bold text-brand-text leading-tight">
                  {row.year}
                </div>
                <div className="text-[12px] sm:text-[13px] text-brand-text/65 leading-tight mt-0.5">
                  {row.phase}
                </div>
              </div>
            ))}
          </div>

          {/* Stacked Bars + Vertical Gridlines */}
          <div className="flex-1 min-w-0 relative py-2">
            {/* Dashed vertical gridlines */}
            <div className="absolute inset-0 pointer-events-none">
              {TICKS.map((tick) => (
                <div
                  key={tick}
                  style={tick === 100 ? { right: 0 } : { left: `${tick}%` }}
                  className="absolute top-0 bottom-0 border-l border-dashed border-border-dark"
                />
              ))}
            </div>

            {/* Rows */}
            <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
              {REVENUE_SHIFT_ROWS.map((row) => (
                <div
                  key={row.year}
                  className="h-12 sm:h-14 w-full flex overflow-hidden rounded-[3px]"
                >
                  <div
                    style={{ width: `${row.direct}%` }}
                    className="h-full bg-[#1B4332] text-white font-semibold text-[13px] sm:text-[15px] flex items-center justify-center border-r-2 border-brand-bg"
                  >
                    {row.direct}%
                  </div>
                  <div
                    style={{ width: `${row.doordash}%` }}
                    className="h-full bg-[#56616B] text-white font-semibold text-[13px] sm:text-[15px] flex items-center justify-center border-r-2 border-brand-bg"
                  >
                    {row.doordash}%
                  </div>
                  <div
                    style={{ width: `${row.manual}%` }}
                    className="h-full bg-[#DDD9D0] text-brand-text font-semibold text-[12px] sm:text-[15px] flex items-center justify-center"
                  >
                    {row.manual}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Automated Share Column */}
          <div className="w-[68px] sm:w-[88px] shrink-0 ml-3 sm:ml-5 pl-3 sm:pl-5 border-l border-border-dark flex flex-col justify-between py-2">
            {REVENUE_SHIFT_ROWS.map((row) => (
              <div
                key={row.year}
                className={`h-12 sm:h-14 flex items-center justify-center text-[15px] sm:text-[18px] font-bold ${
                  row.highlightAutomated ? "text-[#1B4332]" : "text-brand-text"
                }`}
              >
                {row.automated}
              </div>
            ))}
          </div>
        </div>

        {/* X-Axis Percentage Labels */}
        <div className="flex items-center w-full mt-3">
          <div className="w-[48px] sm:w-[60px] shrink-0 pr-3 sm:pr-4" />
          <div className="flex-1 min-w-0 relative h-5">
            {TICKS.map((tick) => {
              if (tick === 0) {
                return (
                  <span
                    key={tick}
                    style={{ left: 0 }}
                    className="absolute top-0 text-[12px] sm:text-[13px] font-medium text-brand-text/65"
                  >
                    0%
                  </span>
                );
              }
              if (tick === 100) {
                return (
                  <span
                    key={tick}
                    style={{ right: 0 }}
                    className="absolute top-0 text-[12px] sm:text-[13px] font-medium text-brand-text/65"
                  >
                    100%
                  </span>
                );
              }
              return (
                <span
                  key={tick}
                  style={{ left: `${tick}%` }}
                  className="absolute top-0 -translate-x-1/2 text-[12px] sm:text-[13px] font-medium text-brand-text/65"
                >
                  {tick}%
                </span>
              );
            })}
          </div>
          <div className="w-[68px] sm:w-[88px] shrink-0 ml-3 sm:ml-5 pl-3 sm:pl-5" />
        </div>
      </div>

      {/* Source Footnote — flush left with text column */}
      <figcaption className="text-[13px] leading-[20px] text-brand-text/65 mt-5">
        Source: Comet Ping Pong Toast POS data (Nov 1 to Dec 15, 2024 to 2026). Pre-migration automated off-premise share was 0%.
      </figcaption>
    </figure>
  );
}
