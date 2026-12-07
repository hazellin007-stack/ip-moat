import Image from "next/image";

export default function WojakIntroEn() {
  return (
    <div className="my-8 space-y-4">
      {/* Before / After image pair */}
      <div className="grid grid-cols-2 gap-3">

        {/* LAST TIME */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-warm-gray tracking-widest uppercase">Last time</span>
          <div className="relative rounded-sm overflow-hidden">
            <Image
              src="/images/wojak_cry.png"
              alt="Last time — crying Wojak holding a cease-and-desist letter"
              width={1122}
              height={1402}
              className="w-full"
            />
            {/* Top overlay — covers Chinese title */}
            <div
              className="absolute top-0 left-0 right-0 p-3"
              style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.90) 60%, transparent 100%)", paddingBottom: "2.5rem" }}
            >
              <p className="text-white font-medium text-base leading-snug">
                Last time,
              </p>
              <p className="text-white font-medium text-base leading-snug">
                you died from an
              </p>
              <p className="font-semibold text-lg leading-snug" style={{ color: "#c8714a" }}>
                information gap.
              </p>
            </div>
          </div>
        </div>

        {/* THIS TIME */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-coral tracking-widest uppercase">This time</span>
          <div className="relative rounded-sm overflow-hidden">
            <Image
              src="/images/wojak_smile.png"
              alt="This time — confident Wojak holding a patent certificate, competitor receives the letter"
              width={1122}
              height={1402}
              className="w-full"
            />
            {/* Top overlay — covers Chinese title */}
            <div
              className="absolute top-0 left-0 right-0 p-3"
              style={{ background: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 70%, transparent 100%)", paddingBottom: "5rem" }}
            >
              <p className="text-white font-medium text-base leading-snug">
                This time,
              </p>
              <p className="font-semibold text-lg leading-snug" style={{ color: "#c8714a" }}>
                you remembered.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline comparison */}
      <div className="rounded-sm p-4 text-xs font-en" style={{ background: "#f5f0e8" }}>
        {/* You row */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-semibold text-charcoal w-20 shrink-0">Last time</span>
          <div className="flex-1 relative">
            <div className="h-px bg-blue-500/40 absolute top-1/2 left-0 right-0" />
            <div className="flex justify-between relative">
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500/60 mb-1" />
                <span className="text-warm-gray text-center leading-tight">tech<br/>ready</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-500 bg-white mb-1" />
                <span className="font-semibold text-charcoal text-center leading-tight">launch<br/>Day 0</span>
              </div>
            </div>
          </div>
        </div>

        {/* Competitor (bad) row */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-semibold w-20 shrink-0" style={{ color: "#c8714a" }}>Competitor</span>
          <div className="flex-1 relative">
            <div className="h-px absolute top-1/2 left-0 right-0" style={{ background: "rgba(200,113,74,0.4)" }} />
            <div className="flex justify-between relative">
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full mb-1" style={{ background: "#c8714a" }} />
                <span className="text-center leading-tight" style={{ color: "#c8714a" }}>files patent<br/>−3 mo</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full border-2 mb-1" style={{ borderColor: "#c8714a", background: "white" }} />
                <span className="text-warm-gray text-center leading-tight">launch<br/>+6 mo</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded px-3 py-2 text-xs font-medium leading-snug"
          style={{ background: "rgba(200,113,74,0.1)", color: "#1a1a1a" }}
        >
          Their product launched <span style={{ color: "#c8714a" }}>6 months after yours</span> —
          but they filed their patent <span style={{ color: "#c8714a" }}>3 months before you</span> did.
        </div>
      </div>
    </div>
  );
}
