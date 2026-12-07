export default function Trap01InfoEn() {
  return (
    <div className="rounded-sm overflow-hidden" style={{ background: "#1a1a1a" }}>
      {/* Scene image — manga illustration is visually self-explanatory */}
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/trap01_stage.png"
          alt="Founder on stage at demo day — competitor photographs the technical slide"
          className="w-full"
          style={{ maxHeight: "380px", objectFit: "cover", objectPosition: "top" }}
        />
        {/* English title overlay */}
        <div
          className="absolute inset-0 flex flex-col justify-end p-5"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 40%, transparent 100%)" }}
        >
          <p className="text-white font-medium text-xl leading-snug">
            Last time, you won the applause.
          </p>
          <p className="font-en text-sm mt-1" style={{ color: "#c8714a" }}>
            You lost the patent moat.
          </p>
        </div>
        {/* Competitor label */}
        <div
          className="absolute top-3 right-3 text-xs font-en px-2 py-1 rounded"
          style={{ background: "rgba(0,0,0,0.6)", color: "#aaa" }}
        >
          Competitor
        </div>
      </div>

      {/* Info boxes */}
      <div className="p-4 space-y-3">

        {/* Timeline row */}
        <div className="rounded-sm p-3 flex gap-4 text-sm" style={{ background: "#f5f0e8", color: "#1a1a1a" }}>
          <div className="flex items-center gap-2 flex-1">
            <span className="text-lg">🕐</span>
            <span className="font-medium">You disclose your tech</span>
            <span className="text-xs" style={{ color: "#888" }}>→ Day 0</span>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <span className="text-lg">✓</span>
            <span className="font-medium" style={{ color: "#c8714a" }}>Competitor files first</span>
            <span className="text-xs" style={{ color: "#888" }}>→ one step ahead</span>
          </div>
        </div>

        {/* Country comparison */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-sm p-3" style={{ background: "#f5f0e8", color: "#1a1a1a" }}>
            <div className="flex items-center gap-1 mb-2">
              <span>🇹🇼</span><span>🇺🇸</span>
              <span className="font-semibold text-xs ml-1">Taiwan / US</span>
            </div>
            <div className="text-xs leading-relaxed" style={{ color: "#555" }}>
              Grace period after public disclosure:
            </div>
            <div className="mt-1 space-y-0.5">
              <div className="text-xs"><span className="font-medium">Design patent</span> — 6 months</div>
              <div className="text-xs"><span className="font-medium">Utility patent</span> — 12 months</div>
            </div>
            <div className="mt-2 text-xs font-medium" style={{ color: "#2a7a2a" }}>
              ✓ Still can file within window
            </div>
          </div>

          <div className="rounded-sm p-3" style={{ background: "#f5f0e8", color: "#1a1a1a" }}>
            <div className="flex items-center gap-1 mb-2">
              <span>🇪🇺</span><span>🇯🇵</span>
              <span className="font-semibold text-xs ml-1">EU / Japan / Most countries</span>
            </div>
            <div className="text-xs leading-relaxed" style={{ color: "#555" }}>
              Novelty is lost from the day of disclosure.
            </div>
            <div className="mt-2 text-xs font-medium" style={{ color: "#c0392b" }}>
              ✗ No grace period
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t" style={{ borderColor: "#2a2a2a" }}>
        <p className="text-xs font-en font-medium text-center" style={{ color: "#c8714a" }}>
          Where you plan to sell determines which rules apply.
        </p>
      </div>
    </div>
  );
}
