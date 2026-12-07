const events = [
  {
    year: "1978",
    top: "Spots the problem",
    bottom: "Bag clogs and loses suction — a structural flaw that profits the manufacturer",
    coral: false,
  },
  {
    year: "1983",
    top: "5,127 prototypes",
    topBadge: "5,127",
    bottom: "Five years, countless failures — filing a patent at every breakthrough",
    coral: true,
  },
  {
    year: "1983–86",
    top: "Every major manufacturer says no",
    bottom: "Hoover, Electrolux — his innovation threatened their most profitable revenue stream",
    coral: true,
  },
  {
    year: "1986",
    top: "Licenses to Japan first",
    bottom: "Royalties fund operations while he prepares to go it alone",
    coral: false,
  },
  {
    year: "1991",
    top: "Builds his own brand",
    bottom: "Dyson Ltd founded — listed in the UK",
    coral: false,
  },
  {
    year: "2000",
    top: "Hoover pays £4M",
    bottom: "Moat asserts dominance — the courts speak for him",
    coral: true,
  },
];

export default function DysonTimelineEn() {
  return (
    <div className="rounded-sm overflow-hidden" style={{ background: "#2a2a2a" }}>
      {/* Header */}
      <div className="text-center px-6 pt-10 pb-6">
        <h3 className="text-white font-medium text-xl md:text-2xl mb-1">
          James Dyson — From Rejection to Empire
        </h3>
        <p className="font-en text-sm" style={{ color: "#a0a0a0" }}>
          A timeline of building a moat nobody asked for
        </p>
      </div>

      {/* Timeline */}
      <div className="px-4 md:px-8 pb-10 overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Top labels */}
          <div className="grid grid-cols-6 gap-1 mb-1">
            {events.map((e) => (
              <div key={e.year} className="text-center px-1">
                {e.topBadge ? (
                  <span
                    className="inline-block text-white text-xs font-semibold px-3 py-1 rounded mb-1"
                    style={{ background: "#c8714a" }}
                  >
                    {e.topBadge}
                  </span>
                ) : (
                  <div className="h-6" />
                )}
                <p
                  className="text-xs font-en leading-snug font-medium"
                  style={{ color: e.coral ? "#c8714a" : "#e0e0e0" }}
                >
                  {e.top}
                </p>
              </div>
            ))}
          </div>

          {/* Line + dots */}
          <div className="relative flex items-center my-3">
            <div className="absolute inset-x-0 h-px" style={{ background: "#c8714a", top: "50%", transform: "translateY(-50%)" }} />
            <div className="grid grid-cols-6 gap-1 w-full relative">
              {events.map((e) => (
                <div key={e.year} className="flex justify-center">
                  <div
                    className="w-3 h-3 rounded-full border-2 relative z-10"
                    style={{
                      background: e.coral ? "#c8714a" : "#2a2a2a",
                      borderColor: "#c8714a",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Year + bottom labels */}
          <div className="grid grid-cols-6 gap-1">
            {events.map((e) => (
              <div key={e.year} className="text-center px-1">
                <p
                  className="font-display text-base font-bold mb-1"
                  style={{ color: e.coral ? "#c8714a" : "#e0e0e0" }}
                >
                  {e.year}
                </p>
                <p className="text-xs font-en leading-snug" style={{ color: "#888" }}>
                  {e.bottom}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="border-t px-6 py-4 text-center" style={{ borderColor: "#3a3a3a" }}>
        <p className="text-xs font-en" style={{ color: "#888" }}>
          Filing patents as he built — not after the product was finished, but at every technical breakthrough
        </p>
      </div>
    </div>
  );
}
