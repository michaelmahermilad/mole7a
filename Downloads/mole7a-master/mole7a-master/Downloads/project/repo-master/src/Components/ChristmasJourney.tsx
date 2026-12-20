import { useState } from "react";

const journeyStops = [
  {
    title: "اتبع النجمة",
    symbol: "✦",
    story:
      "في ليلة هادئة، أضاءت نجمة بيت لحم السماء ودعت الجميع إلى فرح الميلاد.",
  },
  {
    title: "بشارة الملاك",
    symbol: "♡",
    story:
      "بشّر الملاك الرعاة بالخبر المفرح، فانطلقوا بفرح نحو الطفل يسوع.",
  },
  {
    title: "فرحة المغارة",
    symbol: "✝",
    story:
      "وصل الرعاة والمجوس إلى المولود ملك اليهود ، وقدموا هداياهم بحب الي العائلة المقدسة.",
  },
  {
    title: "سؤال الميلاد",
    symbol: "؟",
    story: "ما الذي أرشد المجوس في الطريق إلى الطفل يسوع؟",
  },
];

const answers = ["النجم", "مصباح صغير", "صوت الأجراس"];

export default function ChristmasJourney() {
  const [activeStop, setActiveStop] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [earnedStar, setEarnedStar] = useState(false);
  const isQuiz = activeStop === journeyStops.length - 1;

  function chooseAnswer(choice: string) {
    setAnswer(choice);
    if (choice === answers[0]) {
      setEarnedStar(true);
    }
  }

  function resetJourney() {
    setActiveStop(0);
    setAnswer(null);
    setEarnedStar(false);
  }

  return (
    <aside
      dir="rtl"
      aria-label="رحلة نجمة الميلاد للأطفال"
      className="relative flex min-h-[100svh] flex-col overflow-hidden rounded-[1.75rem] border border-[#e4d4b4] bg-[#fffaf0] p-4 shadow-[0_16px_40px_rgba(74,54,34,0.12)] sm:p-5 lg:sticky lg:top-32 lg:min-h-[680px]"
    >
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#f2d89e]/25 blur-3xl" />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#9b7840]">
            حكاية الميلاد للاطفال
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#741114]">
            رحلة نجمة الميلاد
          </h2>
        </div>
        <div
          dir="ltr"
          className="rounded-full border border-[#e8d8b8] bg-white px-3 py-1.5 text-sm font-bold text-[#9b7840]"
        >
          <span aria-hidden="true">★</span> {earnedStar ? 1 : 0} / 1
        </div>
      </div>

      <div className="relative mt-4 h-40 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#172443] via-[#27365c] to-[#79504b]">
        <div className="absolute left-[18%] top-5 h-1 w-1 rounded-full bg-white/80" />
        <div className="absolute right-[20%] top-8 h-1.5 w-1.5 rounded-full bg-[#f5daa0]" />
        <div className="absolute left-[42%] top-10 h-1 w-1 rounded-full bg-white/70" />
        <div className="absolute right-[39%] top-4 h-1 w-1 rounded-full bg-white/80" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 360 160"
          role="img"
          aria-label="نجمة مضيئة فوق مغارة الميلاد"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0 145 Q85 122 165 147 T360 137 V160 H0Z"
            fill="#29433c"
          />
          <path
            d="M102 151 V104a78 78 0 0 1 156 0v47Z"
            fill="#805548"
          />
          <path
            d="M132 151v-43a48 48 0 0 1 96 0v43Z"
            fill="#302b3d"
          />
          <circle cx="180" cy="111" r="31" fill="#e6bb67" opacity=".14" />
          <path
            d="m180 14 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z"
            fill="#ffe6a3"
          />
          <circle
            cx="145"
            cy="105"
            r="10"
            fill="none"
            stroke="#f1d58d"
            strokeWidth="2"
          />
          <circle cx="145" cy="107" r="6" fill="#d8a77d" />
          <path d="M132 150q1-25 13-28 13 3 14 28Z" fill="#81404e" />
          <path d="M135 135q10-8 20 0l4 15h-27Z" fill="#a65c65" />
          <circle
            cx="215"
            cy="105"
            r="10"
            fill="none"
            stroke="#f1d58d"
            strokeWidth="2"
          />
          <circle cx="215" cy="107" r="6" fill="#bd8968" />
          <path d="M201 150q1-25 14-28 13 3 14 28Z" fill="#536c62" />
          <path d="M203 137q12-8 24 0l3 13h-30Z" fill="#718a72" />
          <path
            d="M158 130h44l-7 12h-30Z"
            fill="#d2a65e"
            stroke="#f4d28c"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M164 125q16-10 32 0l-4 8h-24Z"
            fill="#fff1d2"
          />
          <circle cx="180" cy="124" r="4" fill="#f3d9ac" />
          <path
            d="M75 143q8-11 16 0m176 0q8-11 16 0"
            fill="none"
            stroke="#d6b77c"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute bottom-2 right-3 rounded-full bg-black/20 px-2.5 py-1 text-[10px] font-medium text-white/85">
          مغارة الميلاد
        </div>
      </div>

      <nav aria-label="محطات رحلة الميلاد" className="relative my-5">
        <div className="absolute bottom-4 right-[1.15rem] top-4 w-px bg-[#e6d7bd]" />
        <ol className="space-y-2">
          {journeyStops.map((stop, index) => {
            const isActive = index === activeStop;
            const isComplete =
              index < activeStop ||
              (index === journeyStops.length - 1 && earnedStar);

            return (
              <li key={stop.title}>
                <button
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => {
                    setActiveStop(index);
                    setAnswer(null);
                  }}
                  className={`relative flex w-full items-center gap-3 rounded-xl px-2 py-2 text-right transition ${
                    isActive
                      ? "bg-[#f5ead5] text-[#741114]"
                      : "text-[#756b5e] hover:bg-[#f8f2e7]"
                  }`}
                >
                  <span
                    className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-base ${
                      isComplete
                        ? "border-[#9b7840] bg-[#9b7840] text-white"
                        : isActive
                          ? "border-[#741114] bg-[#741114] text-[#ffe6a3]"
                          : "border-[#d9c9ad] bg-[#fffaf0] text-[#9b7840]"
                    }`}
                  >
                    {isComplete ? "✓" : stop.symbol}
                  </span>
                  <span className="text-sm font-bold">{stop.title}</span>
                  {isActive && (
                    <span className="mr-auto text-[10px] font-semibold text-[#9b7840]">
                      أنت هنا
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <section
        aria-live="polite"
        className="relative mt-auto rounded-2xl border border-[#eee2cc] bg-white p-4 shadow-sm"
      >
        <p className="text-xs font-bold text-[#9b7840]">
          المحطة {activeStop + 1} من {journeyStops.length}
        </p>
        <h3 className="mt-1 text-lg font-extrabold text-[#741114]">
          {journeyStops[activeStop].title}
        </h3>
        <p className="mt-2 text-sm leading-7 text-[#5f574d]">
          {journeyStops[activeStop].story}
        </p>

        {isQuiz ? (
          <div className="mt-4 grid grid-cols-1 gap-2">
            {answers.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => chooseAnswer(choice)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
                  answer === choice
                    ? choice === answers[0]
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                    : "border-[#eee2cc] bg-[#fffdf8] text-[#675b4b] hover:border-[#c5a96f]"
                }`}
              >
                {choice}
              </button>
            ))}
            {answer && (
              <p
                className={`mt-1 text-center text-sm font-bold ${
                  answer === answers[0] ? "text-emerald-700" : "text-[#8b4e43]"
                }`}
              >
                {answer === answers[0]
                  ? "أحسنت! النجمة أرشدت المجوس ⭐"
                  : "حاول مرة أخرى، ما الذي نراه في السماء؟"}
              </p>
            )}
            {earnedStar && (
              <button
                type="button"
                onClick={resetJourney}
                className="mt-2 rounded-xl bg-[#741114] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#5f0d10]"
              >
                ابدأ الرحلة من جديد
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setActiveStop((current) => current + 1)}
            className="mt-4 w-full rounded-xl bg-[#741114] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#5f0d10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b18a45] focus-visible:ring-offset-2"
          >
            {activeStop === 0 ? "ابدأ الرحلة" : "المحطة التالية"}
            <span className="mr-2" aria-hidden="true">
              ←
            </span>
          </button>
        )}
      </section>

      <p className="relative mt-3 text-center text-xs text-[#9b7840]">
        المجد لله في الأعالي وعلى الأرض السلام و بالناس المسرة
      </p>
    </aside>
  );
}
