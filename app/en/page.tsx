import Image from "next/image";
import Nav from "@/components/Nav";
import HeroEn from "@/components/HeroEn";
import ArticleSection from "@/components/ArticleSection";
import SidebarTOC from "@/components/SidebarTOC";
import Footer from "@/components/Footer";
import DysonTimelineEn from "@/components/DysonTimelineEn";
import Trap01InfoEn from "@/components/Trap01InfoEn";

export const metadata = {
  title: "You Remember That Startup Failure",
  description:
    "Why do some founders turn ideas into empires while yours became someone else's product? A field guide to IP moats — by a patent attorney.",
};

export default function HomeEn() {
  return (
    <div className="min-h-screen bg-bg">
      <Nav />
      <HeroEn />

      {/* ── GRID: sidebar + article ───────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:grid lg:grid-cols-[160px_1fr] lg:gap-16">
        <SidebarTOC locale="en" />
        <div>{/* right column */}

      {/* ── NARRATIVE FRAME NOTE ─────────────────────────── */}
      <section className="py-10">
        <div className="max-w-2xl">
          <div className="border-l-2 border-blue-gray pl-4 space-y-2">
            <p className="text-xs font-en font-semibold tracking-widest text-warm-gray uppercase">
              A note on how this article is written
            </p>
            <p className="text-sm text-warm-gray leading-relaxed">
              You&apos;ve seen the trope before — the protagonist makes a fatal mistake, and somehow wakes
              up years earlier with all their memories intact. They know which co-founder will betray them,
              which decision will sink the company, which email will undo everything.
              This time, they won&apos;t make the same mistakes.
            </p>
            <p className="text-sm text-warm-gray leading-relaxed">
              This article borrows that narrative frame —&nbsp;
              <span className="text-charcoal font-medium">except the plot points are real</span>.
              In years of practice, I&apos;ve seen too many founders walk into the same traps.
              They weren&apos;t unintelligent. They just never had a map.
            </p>
            <p className="text-sm font-medium text-charcoal">
              This time, you have the map. Your cheat code is called IP strategy.
            </p>
          </div>
        </div>
      </section>

      {/* ── INTRO ─────────────────────────────────────────── */}
      <section className="py-14">
        <div className="max-w-2xl prose-article">
          <p className="text-lg font-medium text-charcoal">Last time around, you lost to an information gap.</p>
          <p>
            Not because you weren&apos;t trying hard enough. The product you spent five years building
            was real. The technology you thought would change the market was real. And the
            cease-and-desist letter that wiped everything out? Also real.
          </p>
          <p>
            Your competitor used nearly the same core technology. Their product launched six months
            after yours — but they filed their patent three months before you did.
          </p>
          <p className="font-medium text-charcoal">Completely legal. Nothing to sue over. Nothing to get back.</p>

          <div className="my-8 grid grid-cols-2 gap-3">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-medium text-warm-gray tracking-widest uppercase">Last time</span>
              <Image
                src="/images/wojak_cry.png"
                alt="Last time — crying Wojak holding a cease-and-desist letter"
                width={1122}
                height={1402}
                className="w-full rounded-sm"
              />
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-medium text-coral tracking-widest uppercase">This time</span>
              <Image
                src="/images/wojak_smile.png"
                alt="This time — confident Wojak holding a patent certificate, competitor receives the letter"
                width={1122}
                height={1402}
                className="w-full rounded-sm"
              />
            </div>
          </div>

          <hr className="section-rule my-8" />

          <p>
            You&apos;re back now. Five years earlier — back to the afternoon you first opened that
            business plan. You remember everything that happened.
          </p>
          <p>
            The cheat code in second-chance stories was never about suddenly being stronger or
            suddenly having money. It&apos;s something simpler:{" "}
            <strong>advance knowledge</strong>. Knowing the rules — before anyone else realizes
            the game has started.
          </p>
          <p>This time, your cheat code is called <strong>IP strategy</strong>.</p>

          <hr className="section-rule my-8" />

          <p className="text-warm-gray text-sm">
            Before I walk you through the rules, I want you to know: the situations you ran into
            last time, I&apos;ve seen them play out dozens of times in practice. A founder gives a
            detailed technical presentation at a startup competition — eight months later, the core
            technology appears on a competitor&apos;s product page. Someone builds a brand, prepares to
            expand to Southeast Asia, and finds the trademark has already been registered in three
            countries. Someone closes a funding round, celebrates, and then walks straight into
            someone else&apos;s patent minefield.
          </p>
          <p className="text-warm-gray text-sm">
            When they come to me, they&apos;re almost always asking the same question: &ldquo;Does this count
            as infringement?&rdquo; And my answer is almost always the same: &ldquo;No, it doesn&apos;t.&rdquo; Not because
            they did anything wrong — but because nobody gave them a map.
          </p>
          <p className="font-medium text-charcoal">
            This article is the map you didn&apos;t get the first time. This time, you won&apos;t fall into the same traps.
          </p>
        </div>
        <hr className="section-rule mt-14" />
      </section>

      {/* ── PART 1 ────────────────────────────────────────── */}
      <ArticleSection id="part1" partNum="01" titleCn="The IP Mindset — 5 mental models" titleEn="IP 思維底層邏輯">
        <p className="italic text-warm-gray text-sm mb-8">Breaking five assumptions you think are correct</p>

        <p>
          Before we begin, I want to ask you a question: Do you think &ldquo;once you file a patent, you&apos;re
          protected&rdquo; is true?
        </p>
        <p>Most people say: of course — isn&apos;t that the whole point of filing a patent?</p>
        <p><strong>That&apos;s the first illusion we need to break.</strong></p>
        <p>
          IP (Intellectual Property) is not a safe deposit box — put your valuables in, lock it up,
          sleep soundly. It&apos;s more like a battle map. You need to know the terrain, choose the right
          weapons, plant your flags in the right places, and then you can hold your ground. Most
          founders don&apos;t even know where the map is — before they set off.
        </p>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-3">1. Ideas are air. Moats are assets.</h3>
        <p>Ideas are not legally protected. That sounds harsh, but it&apos;s true.</p>
        <p>
          Copyright protects <em>expression</em>, not ideas. Patents protect <em>technical solutions</em>,
          not inspiration. Trademarks protect <em>identifying symbols</em>, not brand feelings.
        </p>
        <p>
          You come up with a better way to brew coffee. That &ldquo;way&rdquo; living in your head is
          air — anyone could think of it. The moment you turn it into a specific device, process, or
          formula and file a patent, it becomes your asset.
        </p>
        <p className="border-l-2 border-charcoal/30 px-4 py-2 text-warm-gray text-sm italic">
          Air is free for everyone to breathe. Only when you can it does it have value.
        </p>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-3">2. First to file wins — not first to invent</h3>
        <p>
          The vast majority of countries in the world — including Taiwan, mainland China, the EU,
          and Japan — operate on a &ldquo;first-to-file&rdquo; system. Whoever files first owns the patent. It
          doesn&apos;t matter who thought of it first. It doesn&apos;t matter who built it first.
        </p>
        <p>
          The US was one of the rare &ldquo;first-to-invent&rdquo; holdouts until 2013 — it has since switched
          to first-to-file as well.
        </p>
        <p>
          What does this mean? Your competitor can come up with the same technology after you —
          but if they file one day before you, that patent is theirs, not yours. You could even
          end up being sued for infringement.
        </p>
        <p className="border-l-2 border-charcoal/30 px-4 py-2 text-warm-gray text-sm italic">
          This isn&apos;t unfair — it&apos;s the rule. You need to know the rules to win.
        </p>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-3">3. IP has four building materials — use the wrong one and you can&apos;t build a wall</h3>
        <p>Most people treat IP as one thing. It&apos;s actually four completely different tools:</p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-rule">
                <th className="text-left py-2 pr-4 font-semibold text-charcoal">Tool</th>
                <th className="text-left py-2 pr-4 font-semibold text-charcoal">Protects</th>
                <th className="text-left py-2 pr-4 font-semibold text-charcoal">Duration</th>
                <th className="text-left py-2 font-semibold text-charcoal">How to get it</th>
              </tr>
            </thead>
            <tbody className="text-warm-gray divide-y divide-rule/50">
              {[
                ["Patent", "Technology, structure, appearance", "20 yrs (utility) / varies (design)", "Application + examination"],
                ["Trademark", "Brand name, logo, color, sound", "10 yrs (renewable indefinitely)", "Application + examination"],
                ["Copyright", "Articles, code, design, music", "Life of author + 50–70 yrs", "Automatic upon creation"],
                ["Trade Secret", "Formulas, processes, client lists", "Indefinite (while kept secret)", "Reasonable confidentiality measures"],
              ].map(([tool, obj, dur, how]) => (
                <tr key={tool}>
                  <td className="py-2 pr-4 font-medium text-charcoal">{tool}</td>
                  <td className="py-2 pr-4">{obj}</td>
                  <td className="py-2 pr-4">{dur}</td>
                  <td className="py-2">{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-l-2 border-charcoal/30 px-4 py-2 text-warm-gray text-sm italic">
          Using the wrong tool is like buying fire insurance and then suffering a flood — you paid the premium, but you can&apos;t recover a cent.
        </p>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-3">4. IP is an offensive weapon, not just a shield</h3>
        <p>Most people think of IP as &ldquo;protection.&rdquo; People who truly understand IP think of &ldquo;leverage.&rdquo;</p>
        <p>A single patent can:</p>
        <ul className="list-none space-y-1.5 my-4 text-sm">
          {[
            ["License", "Collect royalties from competitors — let them make money for you"],
            ["Raise valuation", "Boost company assets on paper, improve financing terms"],
            ["Litigate", "Force infringers out of the market or extract damages"],
            ["Cross-license", "Swap for competitors&apos; technology, reduce development costs"],
            ["Deter", "Make potential copycats see your patent portfolio and choose to go elsewhere"],
          ].map(([key, val]) => (
            <li key={key} className="flex gap-2">
              <span className="text-coral font-semibold shrink-0">{key}</span>
              <span className="text-warm-gray">{val}</span>
            </li>
          ))}
        </ul>
        <p className="bg-bg-card border-l-2 border-coral px-4 py-3 rounded-sm text-sm">
          A moat doesn&apos;t just keep enemies out — it also lets you go on the offensive.
        </p>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-3">5. Think about it on Day One — not right before launch</h3>
        <p>
          Many founders approach IP planning like this: build the product first, sort it out later.
          Wait until funding comes through, then file. When you&apos;re about to launch, spot gaps, patch
          them up fast.
        </p>
        <p>That sequence is extremely costly.</p>
        <p>
          Patent filing requires &ldquo;novelty&rdquo; — once you&apos;ve publicly disclosed the technology
          (at a conference, in a paper, on social media), you lose eligibility in many countries.
          There&apos;s no going back.
        </p>
        <p>
          More importantly: moats need to be built before competitors enter your market, not while
          they&apos;re already operating inside it.
        </p>
      </ArticleSection>

      {/* ── PART 2 ────────────────────────────────────────── */}
      <ArticleSection id="part2" partNum="02" titleCn="An Inventor's Story" titleEn="一個發明家的故事">
        <p className="italic text-warm-gray text-sm mb-8">
          Before you execute your plan, meet someone who had no second chance — but rewrote the game by knowing the rules.
        </p>

        <p>England. An ordinary afternoon.</p>
        <p>
          An inventor — not an engineer, not a scientist — was using an everyday household appliance
          and noticed it was losing performance over time. He took it apart, found the root cause: a
          consumable that had to be replaced regularly. Its very existence was structurally designed
          to cause the appliance to degrade — but for the manufacturer, this design was perfect.
          Because every time you used it up, you had to buy another.
        </p>
        <p>He thought: what if I revolutionized this consumable entirely?</p>
        <p>
          He had observed a physical separation method at an industrial site — no consumables, no
          clogging, working purely through mechanics. He wanted to miniaturize that principle and
          put it inside the appliance.
        </p>
        <p>What followed was five years, and <strong>5,127 prototypes</strong>. Not 5. Not 50. 5,127.</p>

        <p className="bg-bg-card border-l-2 border-coral px-4 py-3 rounded-sm text-sm my-8">
          But throughout this entire period, he did something most people wouldn&apos;t:{" "}
          <strong>He filed a patent for every technical breakthrough, every key design — not after the product was finished, but as he went.</strong>
        </p>

        <p>
          Years later, he took his finished product and knocked on the doors of nearly every industry giant.
        </p>
        <p>They all turned him down.</p>
        <p>
          Not because the technology wasn&apos;t good enough. Because{" "}
          <em>the consumable he wanted to revolutionize was generating hundreds of millions of dollars a year for these companies</em>.
          His innovation would kill their most profitable business model. For them, this wasn&apos;t an
          opportunity — it was a threat.
        </p>
        <p>
          By the time the giants rejected him, he had a stack of patents in hand. He licensed them
          out first, using the royalties to fund operations. A few years later, he set up his own
          company, manufactured and sold his own product.
        </p>
        <p>
          The market gave him his answer. His product quickly found its footing. One of the major
          manufacturers couldn&apos;t sit still — they launched a product that clearly borrowed his core
          principles.
        </p>
        <p><strong>He sued.</strong></p>
        <p>
          The court ruled in his favor: infringement, £4 million in damages. That&apos;s what a moat
          fighting back looks like — not a confrontation, not a press release, but a stack of flags
          planted in advance, letting the courts speak for you.
        </p>

        <p className="mt-8 text-warm-gray italic text-sm">
          Have you guessed who this inventor is? Keep reading — the answer is coming.
        </p>
      </ArticleSection>

      {/* ── PART 3 ────────────────────────────────────────── */}
      <ArticleSection id="part3" partNum="03" titleCn="6 Fatal IP Traps" titleEn="六個讓創業者摔跤的陷阱">
        <p className="italic text-warm-gray text-sm mb-4">
          Before I reveal who that inventor is — let me introduce six archetypes.
        </p>
        <p className="text-warm-gray text-sm mb-8">
          Every second-chance story has familiar characters: the impulsive hero, the perfectionist
          strategist, the glory-hungry general... These same archetypes exist in business — except
          the traps they fall into are called IP mistakes. If you recognize yourself in one of these —
          good. That&apos;s the most valuable thing you&apos;ll read today.
        </p>

        {[
          {
            num: "01",
            archetype: "The Eager Founder",
            name: "The Public Disclosure Trap",
            hook: "Have you ever stood on stage explaining your technology in detail, feeling like this was the best marketing you could do?",
            scene: "You enter a startup competition. You give a media interview. You share a technical breakthrough on social media. The judges, journalists, and followers are all impressed by your core mechanics. You feel like this exposure put you ahead.\n\nThe law sees it differently. Most countries' patent law requires \"novelty\" — before the filing date, the technology cannot have been publicly disclosed. Taiwan offers a six-month grace period; many countries don't. The moment you go public, you've handed the key to every person in the room. Completely legally.",
            escape: "If that inventor were sitting beside you, he'd pull you back before you walked on stage: 'Hold on. There are a few technical points in this deck — let's send the application this morning. You can present whatever you like, but we need to establish the filing date first. Thirty minutes.'",
            contrast: "Last time around, you walked on stage, got the applause, and lost the technology. This time, you file first, then walk on stage.",
            image: { src: "/images/trap01_stage.png", alt: "Public disclosure trap: getting applause while competitor files the patent", width: 1122, height: 1402 },
          },
          {
            num: "02",
            archetype: "The Perfectionist",
            name: "The Late Filing Trap",
            hook: "Have you ever said this: \"Let me finish the feature set properly before I file.\"",
            scene: "You have a core technology. You know it's right. But you want to optimize a little more. Run it for another month. Do a few more A/B tests to confirm the direction. This feels responsible.\n\nBut you're not filing a finished product — you're filing a scope of rights. Your competitor doesn't need to wait for you to finish — they just need to take the logic you're still refining and file one day before you. First-to-file. First come, first served. Nobody asks who built it better.",
            escape: "If that inventor were sitting beside you, he'd say: 'On the day I finished my hundredth prototype, I filed. It wasn't perfect — I went on to make five thousand more, and I filed a new application for every breakthrough. Shoot first, adjust the target later.'",
            contrast: "Last time around, you waited for perfection while your competitor waited for the filing date. This time, you plant your flag first, then refine.",
            metaphor: "Indiana Jones slips into the temple and spends an agonizing amount of time calculating the exact weight of the golden idol, adding grains of sand one by one, determined to swap it out at the perfect moment — one gram too many triggers the trap, one gram too few triggers it too. He wants it flawless, professional, responsible.\n\nAnd then? He agonizes his way to the exit with the idol, turns around, and finds Belloq waiting at the entrance. Belloq never crawled through tunnels, never calculated weight, never broke a sweat — he just smiles at the door, and elegantly holds out his hand: \"Dr. Jones. I've been waiting for you to bring it out.\"\n\nFirst-to-file is that door. While you're still deep in the temple agonizing over those extra grams of perfection (\"one more month,\" \"a few more A/B rounds\"), your competitor is Belloq — standing at the exit. He doesn't need to be better at finding treasure. He just needs to reach out one day before you.",
            metaphorLabel: "Indiana Jones · The Opening Golden Idol",
            image: { src: "/images/pf02.png", alt: "Indiana Jones golden idol swap — the late filing trap", width: 1122, height: 1402 },
          },
          {
            num: "03",
            archetype: "Wrong Tool, Wrong Battle",
            name: "The Wrong Insurance Trap",
            hook: "You spent a fortune getting a stack of patent certificates — and then your lawyer looks through them and says: none of these will touch your competitor.",
            scene: "A hardware startup spent millions obtaining product appearance and structural patents in eight countries. It looked comprehensive.\n\nTwo years later, a competitor launches a nearly identical product. Their engineers had read the paper you presented at a technical symposium — a paper that described your core manufacturing process in detail. They copied the process and worked around all your structural patents by simply changing the appearance.\n\nThe same mistake, on two levels: protected the \"form,\" didn't protect the \"method\"; then published the core process as an academic paper, saving your competitor three years of R&D costs — for free.",
            escape: "If that inventor were sitting beside you, he'd start by asking: 'What part are you most afraid of someone taking?' Appearance (→ design patent)? Process method (→ utility patent + confidentiality)? Formula (→ trade secret — never disclose it)? The answer determines the strategy. Not your budget.",
            contrast: "Last time around, you protected the surface; they copied the core and used your own paper as their R&D blueprint. This time, you first ask: what am I truly afraid of losing?",
            metaphor: "The Empire spends immeasurable resources building the ultimate weapon capable of destroying planets — but there's a leaked design blueprint that lets the Rebellion find that \"just big enough for a proton torpedo\" two-meter exhaust port. Your symposium paper is that blueprint. Your competitor didn't \"crack\" your design patents. You personally mapped the gap in your defenses with coordinates and a scale bar, and published it in a journal for people to cite.",
            metaphorLabel: "Star Wars · The Death Star's exhaust port",
            image: { src: "/images/pf03.png", alt: "Star Wars Death Star exhaust port — wrong insurance trap", width: 1672, height: 941 },
          },
          {
            num: "04",
            archetype: "Territory Misjudgment",
            name: "The Wrong Territory Trap",
            hook: "You've registered all your trademarks in Taiwan, feeling ready — and then you try to enter mainland China or Southeast Asia, and find you have to start over from scratch.",
            scene: "A Taiwan trademark only protects the Taiwan market. No matter how thoroughly you file in Taiwan, it's worth zero in mainland China. More commonly: when you're about to enter a market, you discover that \"trademark squatters\" have already registered your brand name there. Getting it back means litigation, rebranding, or buying it back — every path is expensive.\n\nYour moat must be built on the territory you want to defend — not on the ground where your office happens to be.",
            escape: "If that inventor were sitting beside you, he'd say: 'Where do you plan to sell? File there. Not where you're comfortable. Protection follows the market, not your office address.'",
            contrast: "Last time around, you held Taiwan and lost Southeast Asia. This time, you confirm the battlefield first, then deploy your forces.",
            metaphor: "Dumbledore and Harry drink an entire lake of poison, risk their lives, and finally crack open the locket — only to find a note inside: \"I know I'll die. I've already taken the real one.\" You plant your flags in Taiwan with great fanfare, but that R.A.B. in Southeast Asia was already there before you, quietly registering the genuinely valuable territory — and now they're waiting for you to show up and pay the ransom.",
            metaphorLabel: "Harry Potter · The real Horcrux was already taken by R.A.B.",
            image: { src: "/images/pf04.png", alt: "Harry Potter Horcrux taken by R.A.B. — wrong territory trap", width: 1672, height: 941 },
          },
          {
            num: "05",
            archetype: "The Fearless Charger",
            name: "The No License to Operate Trap",
            hook: "You've been building for two years, feeling like you're on a road no one else has taken — and then a letter arrives telling you: this road has an owner.",
            scene: "A founder spent two years developing a breakthrough medical device, was ready to launch, then received a cease-and-desist: a competitor's core patent, filed years earlier, covered their product.\n\nYou weren't building on your own land. You were building on someone else's land for two years before discovering the deed wasn't yours. This is called a Freedom to Operate (FTO) analysis — confirming whether you have the \"freedom to operate.\" Most startups skip this step entirely, until the letter arrives.",
            escape: "If that inventor were sitting beside you, he'd say: 'Before you commit major resources, do a terrain survey. Know where the minefields are, so you can choose to go around them — or challenge them with full awareness.'",
            contrast: "Last time around, you charged into the dungeon only to discover the map belonged to someone else. This time, you survey the terrain first, then decide which path to take.",
            metaphor: "In the climactic scene of Kung Fu Hustle, the most feared assassin — The Beast — faces the hero's most powerful strike. He doesn't dodge. He catches the hit between two fingers without flinching, turns to the crowd, and asks: \"Is there anyone else?\"\n\nThat casual two-finger deflection is the cease-and-desist letter. Without a Freedom to Operate analysis, your best punch in the market is just a bullet that someone more powerful can catch with two fingers. The question isn't whether you can fight — it's whether you've checked if the arena already has a master.",
            metaphorLabel: "Kung Fu Hustle · The Beast's two-finger deflection",
            image: { src: "/images/pf05.png", alt: "Kung Fu Hustle Beast catches bullet — no license to operate trap", width: 1122, height: 1402 },
          },
          {
            num: "06",
            archetype: "The Empire Builder",
            name: "The Overexpansion Trap",
            hook: "You just closed a funding round. Your advisor says: while you have the money, protect every market. You think this is the ultimate strategy.",
            scene: "You file PCT designating thirty countries and register trademarks across a dozen classes. It sounds comprehensive.\n\nHere's a number: a single European patent, completing grant procedures in thirteen or fourteen countries — just the national validation fees, not counting the examination fees and multiple rounds of office actions — can cost close to two million Taiwan dollars. Plus annual maintenance fees every year; miss them and the patent lapses. Multiply by thirty countries and multiple applications, and many startups eventually can't afford the maintenance costs — the patents lapse. Spent millions, kept nothing.",
            escape: "If that inventor were sitting beside you, he'd say: 'I have over seven thousand patents — but I built them one step at a time. What are your most important markets right now? Defend those first. Thin coverage everywhere is far weaker than deep coverage in three to five core markets.'",
            contrast: "Last time around, you spread money across thirty countries and held none of them. This time, you pick three and hold them like a fortress.",
            metaphor: "\"Give me a lever long enough and a fulcrum on which to place it, and I shall move the world.\" The famous line everyone remembers is \"move the world\" — but what everyone forgets is the part that actually makes it work: the fulcrum.\n\nA lever needs three things — a long enough bar, a precise fulcrum, and all your force concentrated at one end. The \"Empire Builder\" startup hears \"move the world\" and charges out: PCT designating thirty countries, trademarks across fifteen classes. That's not building a lever. That's pressing both hands flat against the Earth and pushing everywhere at once. No fulcrum. No bar. Just your funding, spread evenly across thirty directions.\n\nThe real leverage play: find the one or two \"fulcrum countries\" that can move the whole market — your main production hub, your main sales market, where your competitors are based — and press down hard at that one end. Rather than planting thirty short sticks that can't move anything, plant three long levers at three real fulcrums. Work smarter, not harder: it's not the size of the force that wins, it's where you put it.",
            metaphorLabel: "Archimedes · Give me a fulcrum and I shall move the world",
            image: { src: "/images/pf06.png", alt: "Archimedes lever — overexpansion trap, fulcrum beats brute force", width: 1122, height: 1402 },
          },
        ].map((trap) => (
          <div key={trap.num} className="mb-10 last:mb-0">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-display text-coral text-2xl leading-none">{trap.num}</span>
              <h3 className="text-charcoal font-semibold text-lg">{trap.name}</h3>
            </div>
            <span className="inline-block text-xs font-en font-medium text-warm-gray mb-4">
              {trap.archetype}
            </span>

            <p className="bg-blue-gray/10 border-l-2 border-blue-gray px-4 py-3 rounded-sm text-sm text-charcoal font-medium mb-4">
              {trap.hook}
            </p>

            <div className="text-warm-gray text-sm leading-relaxed mb-4 space-y-3">
              {trap.scene.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="bg-bg-card border-l-2 border-coral px-4 py-3 rounded-sm text-sm">
              <span className="text-coral font-semibold">Escape route: </span>
              {trap.escape}
            </div>

            {"contrast" in trap && trap.contrast && (
              <p className="mt-3 text-xs font-en text-warm-gray italic border-t border-rule pt-3">
                {trap.contrast}
              </p>
            )}
            {"metaphor" in trap && trap.metaphor && (
              <div className="mt-6 bg-charcoal rounded-sm px-5 py-4 space-y-2">
                <p className="text-xs font-en font-semibold tracking-widest text-coral uppercase">
                  🎬 {(trap as any).metaphorLabel}
                </p>
                <p className="text-white/70 text-sm leading-relaxed">{trap.metaphor}</p>
              </div>
            )}
            {"image" in trap && trap.image && (
              trap.num === "01" ? (
                <div className="mt-4">
                  <Trap01InfoEn />
                </div>
              ) : (
                <div className="mt-4 rounded-sm overflow-hidden relative">
                  <Image
                    src={trap.image.src}
                    alt={trap.image.alt}
                    width={trap.image.width}
                    height={trap.image.height}
                    className="w-full"
                  />
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-charcoal text-coral text-xs font-medium tracking-widest px-3 py-1.5 rounded-full uppercase">
                      {trap.archetype}
                    </span>
                  </div>
                </div>
              )
            )}
            {trap.num !== "06" && <hr className="section-rule mt-8" />}
          </div>
        ))}
      </ArticleSection>

      {/* ── REVEAL ────────────────────────────────────────── */}
      <section className="py-14">
        <div className="max-w-2xl">

          <div className="border border-rule rounded-sm p-6 mb-10 bg-bg-card">
            <p className="text-xs font-en font-semibold tracking-widest text-warm-gray uppercase mb-5">
              Last chance — have you guessed it?
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "England, late 1970s",
                "vacuum cleaner",
                "dust bag",
                "cyclone separation",
                "5,127 prototypes",
                "Hoover",
                "£4 million",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs border border-rule text-charcoal px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="font-display text-4xl text-charcoal mb-6 leading-none">The reveal.</p>
          <h2 className="text-charcoal text-2xl font-semibold mb-6">
            That inventor&apos;s name is James Dyson.
          </h2>
          <div className="prose-article">
            <p>
              The 5,127 prototypes are real. The rejections from industry giants are real. The
              lawsuit in England against Hoover — winning £4 million — is real. Today, Dyson holds
              over seven thousand patents worldwide. Not just shields: they are his weapons and his
              map for going on the offensive.
            </p>

            <div className="my-8">
              <DysonTimelineEn />
            </div>

            <hr className="section-rule my-8" />

            <p>But the story didn&apos;t end in England.</p>
            <p>
              When Dyson entered the Chinese market, the moat had to be rebuilt from scratch.
              Chinese competitors spotted his product&apos;s appearance — the transparent dust canister,
              the distinctive cyclone structure — and started copying, flooding the market with
              imitations.
            </p>
            <p>
              But Dyson had already filed design patents in China. He took those China-registered
              patents to Chinese courts, and won the judgments he was owed.
            </p>
            <p className="bg-bg-card border-l-2 border-coral px-4 py-3 rounded-sm text-sm">
              This detail matters: he wasn&apos;t protected in China because he had patents in England.
              He was protected in China because he had{" "}
              <strong>filed in China</strong>. These are completely different things.
            </p>
            <p>
              Many Taiwanese brands build strong domestic presence, then enter new markets only to
              find their trademark has been registered by a squatter, their design copied by local
              manufacturers — because Taiwan&apos;s protection stops at Taiwan&apos;s border. Your moat must
              be built on the territory you want to defend.
            </p>
          </div>
        </div>
        <hr className="section-rule mt-14" />
      </section>

      {/* ── PART 4 ────────────────────────────────────────── */}
      <ArticleSection id="part4" partNum="04" titleCn="30-Day Moat Framework" titleEn="從點子到護城河的 30 天框架">
        <p className="italic text-warm-gray text-sm mb-8">
          You don&apos;t need to understand all the law — you just need to ask the right questions
        </p>

        <p>
          Many people think IP is complex — something only lawyers and patent agents can understand.
          That belief itself puts you behind the starting line.
        </p>
        <p>You don&apos;t need to become an expert. But you need to know: what questions to ask, and when.</p>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-4">What are you most afraid of someone taking from you?</h3>
        <div className="bg-bg-card rounded-sm p-5 text-sm space-y-2 font-en my-6">
          {[
            ["Technical principle, function, process", "→", "Utility patent"],
            ["Appearance, form, UI/UX visual design", "→", "Design patent"],
            ["Brand name, logo, tagline, packaging", "→", "Trademark"],
            ["Code, articles, images, music", "→", "Copyright (automatic)"],
            ["Formula, client list, internal processes", "→", "Trade secret"],
          ].map(([from, arrow, to]) => (
            <div key={from} className="flex items-baseline gap-2">
              <span className="text-warm-gray flex-1 min-w-0">{from}</span>
              <span className="text-warm-gray/50 shrink-0">{arrow}</span>
              <span className="text-coral font-semibold shrink-0">{to}</span>
            </div>
          ))}
        </div>

        <h3 className="text-charcoal font-semibold text-lg mt-10 mb-4">30-Day action checklist</h3>
        <div className="space-y-3">
          {[
            {
              day: "Day 0",
              title: "Establish confidentiality",
              desc: "Get employee NDAs and all external partner agreements signed. This is a prerequisite for everything else. Especially before pitching investors — VCs typically won't sign NDAs, but the most sensitive technical details in your deck can be disclosed after you've filed.",
              highlight: true,
            },
            {
              day: "Day 1–3",
              title: "IP audit",
              desc: "What do you have? Technology, brand, design, trade secrets — list everything.",
            },
            {
              day: "Day 4–7",
              title: "Competitor IP map",
              desc: "What have your main competitors filed? In which markets? Patent databases are public — anyone can search them.",
            },
            {
              day: "Day 8–14",
              title: "Prioritization decisions",
              desc: "What are your core assets? Which markets matter most? How should you allocate your budget?",
            },
            {
              day: "Day 15–30",
              title: "Start filing",
              desc: "Work with a professional to begin the process for your highest-priority items.",
            },
          ].map(({ day, title, desc, highlight }) => (
            <div
              key={day}
              className={`flex gap-4 p-4 rounded-sm ${highlight ? "bg-blue-gray/10 border-l-2 border-blue-gray" : "bg-bg-card"}`}
            >
              <div className="font-en font-semibold text-coral text-sm shrink-0 w-20">{day}</div>
              <div>
                <div className="font-semibold text-charcoal text-sm mb-1">{title}</div>
                <div className="text-warm-gray text-sm leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-charcoal text-white p-6 rounded-sm">
          <p className="font-semibold text-sm mb-2 text-blue-gray">One question to test your moat strength:</p>
          <p className="text-white/90 leading-relaxed">
            &ldquo;If you publicly disclosed all your technical details and brand strategy tomorrow, how much could a competitor replicate within three months?&rdquo;
          </p>
          <p className="text-white/50 text-sm mt-3">If the answer is more than 60%, your moat isn&apos;t deep enough yet.</p>
        </div>

        <div className="mt-12 prose-article">
          <p>Moats aren&apos;t something you build after you&apos;ve made it big.</p>
          <p>
            James Dyson started filing patents on every technical breakthrough before his first
            prototype was even finished. He didn&apos;t do this because he was rich — he was poor for
            many years. He did it because he knew: without a moat, your hard work can be legally
            replicated.
          </p>
          <p>Your idea deserves to be protected. But it won&apos;t protect itself.</p>
          <p className="font-medium text-charcoal">That responsibility is yours, starting on Day One.</p>
        </div>
      </ArticleSection>

        </div>{/* end right column */}
      </div>{/* end grid */}

      {/* ── PARADOX + LONG-TERM PARTNER CTA ──────────────── */}
      <section className="bg-charcoal mt-20">
        <div className="max-w-2xl mx-auto px-6 md:px-10 py-20">

          <p className="text-xs font-en font-semibold tracking-widest text-white/30 uppercase mb-8">
            An honest word
          </p>

          <h2 className="text-white text-2xl md:text-3xl font-medium leading-snug mb-8">
            Every piece of IP strategy advice has its counterargument.
          </h2>

          <div className="space-y-3 mb-10">
            {[
              ["File early", "but filing too much burns cash, filing in the wrong direction wastes it entirely"],
              ["Don't file too late", "but sometimes filing too early exposes your technology to the world"],
              ["Go multi-jurisdictional", "but filing in every country can bankrupt an early-stage startup"],
              ["Keep costs down", "but cutting costs in the wrong place leaves gaps in your protection"],
            ].map(([left, right]) => (
              <div key={left} className="flex items-baseline gap-3 text-sm">
                <span className="text-coral font-medium shrink-0">{left}</span>
                <span className="text-white/30">—</span>
                <span className="text-white/50">{right}</span>
              </div>
            ))}
          </div>

          <p className="text-white/60 text-sm leading-relaxed mb-4">
            These aren&apos;t contradictions — they&apos;re tradeoffs. Every decision point depends on where
            your product is right now, where your competitors are building their positions, and how
            long your runway can sustain your choices.
          </p>
          <p className="text-white/60 text-sm leading-relaxed mb-4">
            The problem is, every time you consult an advisor, you have to re-explain your business
            logic, your technical direction, and all those inconvenient details you&apos;d rather not say
            out loud. And then you switch advisors, and you have to say it all again.
          </p>
          <p className="text-white/80 text-sm font-medium leading-relaxed mb-12">
            Having a long-term IP partner — someone who knows every inflection point in your
            product&apos;s lifecycle, remembers what you&apos;ve told them in confidence, and can discuss
            &ldquo;your specific situation&rdquo; at every decision point instead of giving you textbook answers —
            that&apos;s where a real moat actually starts.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={`https://mail.google.com/mail/?view=cm&to=hazel@eudaimonia-ip.com&su=${encodeURIComponent('IP Strategy Consultation')}&body=${encodeURIComponent('Hi Hazel,\n\nI read "From Idea to Moat" and would like to learn more about IP strategy consulting.\nHere\'s a quick snapshot of where I am:\n\n1. Company / product name:\n2. Current stage (concept / in development / already launched):\n3. Main market (Taiwan / Asia / US-Europe / other):\n4. Current IP status (none / applications in progress / already have patents/trademarks):\n5. The main problem I want to solve or what I\'m most worried about:\n\nLooking forward to your reply!')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral text-white font-en font-semibold text-sm px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Tell me about your situation →
            </a>
            <span className="text-white/25 text-xs font-en">
              We read every message.
            </span>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
