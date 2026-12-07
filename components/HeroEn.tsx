import Link from "next/link";

const toc = [
  {
    num: "01",
    en: "The IP Mindset",
    cn: "IP 思維底層邏輯",
    desc: "5 mental models that change how you think about protection",
    href: "#part1",
  },
  {
    num: "02",
    en: "An Inventor's Story",
    cn: "一個發明家的故事",
    desc: "One man who knew the rules — and rewrote the game",
    href: "#part2",
  },
  {
    num: "03",
    en: "6 Fatal IP Traps",
    cn: "六個致命陷阱",
    desc: "Six archetypes, six traps — spot yourself before it's too late",
    href: "#part3",
  },
  {
    num: "04",
    en: "30-Day Moat Framework",
    cn: "30天護城河框架",
    desc: "From idea to protection — step by step",
    href: "#part4",
  },
];

export default function HeroEn() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-0">
      <div className="inline-flex items-center gap-1.5 bg-coral-lt text-coral text-xs font-en font-semibold tracking-widest px-3 py-1.5 rounded-full mb-6 uppercase">
        IP Strategy · 知識產權策略
      </div>

      <div className="flex items-start gap-4 md:gap-6">
        <div
          className="font-display text-rule select-none leading-none shrink-0"
          style={{ fontSize: "clamp(72px, 10vw, 120px)" }}
          aria-hidden
        >
          01
        </div>

        <div className="border-l-2 border-rule pl-4 md:pl-6 pt-1">
          <h1
            className="font-medium text-charcoal leading-tight tracking-tight"
            style={{ fontSize: "clamp(26px, 4vw, 52px)" }}
          >
            You got a second chance.
            <br />
            You remember that{" "}
            <span className="underline-coral">startup failure</span>.
            <br />
            This time, you won&apos;t fall into the same traps.
          </h1>

          <p className="font-en mt-4 text-warm-gray" style={{ fontSize: "clamp(13px, 1.3vw, 17px)" }}>
            A second-chance field guide to IP moats{" "}
            <span className="text-warm-gray">— by a patent attorney</span>
          </p>

          <p className="text-warm-gray text-sm mt-2">
            By Hazel Lin · 30 min read · Patent Attorney · Trademark Agent · IP Strategist
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-rule pt-6 grid grid-cols-3 divide-x divide-rule">
        {[
          { num: "4",    label: "Parts",    coral: false },
          { num: "30",   label: "min read", coral: false },
          { num: "100%", label: "Free",     coral: true  },
        ].map(({ num, label, coral }) => (
          <div key={label} className="flex items-baseline gap-2 px-4 first:pl-0">
            <span className={`font-display text-3xl md:text-4xl leading-none ${coral ? "text-coral" : "text-charcoal"}`}>
              {num}
            </span>
            <span className="font-en text-warm-gray text-sm">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {toc.map((item, i) => (
          <Link
            key={item.num}
            href={item.href}
            className={`group bg-bg-card p-4 rounded-sm transition-colors border-t-2 ${
              i === 0 ? "border-coral hover:bg-coral-lt" : "border-blue-gray hover:bg-bg-card-b"
            }`}
          >
            <div className={`font-display text-xl leading-none mb-2 ${i === 0 ? "text-coral" : "text-warm-gray"}`}>
              {item.num}
            </div>
            <div className="text-charcoal font-medium text-sm leading-snug mb-1">{item.en}</div>
            <div className="font-en text-warm-gray text-xs mb-2">{item.cn}</div>
            <div className="text-warm-gray text-xs leading-relaxed border-t border-rule pt-2">{item.desc}</div>
          </Link>
        ))}
      </div>

      <hr className="section-rule mt-10" />
    </section>
  );
}
