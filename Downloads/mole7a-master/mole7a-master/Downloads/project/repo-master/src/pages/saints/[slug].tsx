import React, { useMemo } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import {
  CHURCH_CONTEXT,
  SAINTS_DATA,
  getSaintBySlug,
  type SaintRecord,
} from '../../saints.data';

const BACK_PATH = '/';
const BASE_PATH = '/saints';

export default function SaintProfilePage() {
  const router = useRouter();

  const slug =
    router.isReady && typeof router.query.slug === 'string'
      ? router.query.slug
      : '';

  const saint: SaintRecord | undefined = useMemo(
    () => (slug ? getSaintBySlug(slug) : undefined),
    [slug]
  );

  const navigation = useMemo(() => {
    if (!saint) return { prevSaint: undefined, nextSaint: undefined };
    const currentIndex = SAINTS_DATA.findIndex((item) => item.id === saint.id);
    return {
      prevSaint: currentIndex > 0 ? SAINTS_DATA[currentIndex - 1] : undefined,
      nextSaint:
        currentIndex >= 0 && currentIndex < SAINTS_DATA.length - 1
          ? SAINTS_DATA[currentIndex + 1]
          : undefined,
    };
  }, [saint]);

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    void router.push(path);
  };

  if (!router.isReady) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#7E1215] px-4 py-10 text-amber-200"
      >
        جاري تحميل السيرة...
      </main>
    );
  }

  if (!saint) {
    return (
      <>
        <Head>
          <title>{CHURCH_CONTEXT.pageTitle} — {CHURCH_CONTEXT.churchName}</title>
        </Head>

        <main className="min-h-screen bg-[#7E1215] px-4 py-10 sm:px-6">
          <article
            dir="rtl"
            className="mx-auto max-w-4xl rounded-3xl border border-amber-400/30 bg-[#7E1215] p-8 text-center text-white shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <p className="text-xs font-semibold text-amber-300">
              {CHURCH_CONTEXT.churchName}
            </p>
            <h1 className="mt-2 text-2xl font-black">لم يتم العثور على السيرة</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              الرابط المطلوب غير مطابق لأي من القديسين أو الشهداء المسجلين في بيانات الكنيسة.
            </p>
            <a
              href={BACK_PATH}
              onClick={(e) => handleNavigate(e, BACK_PATH)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-amber-300/50 bg-amber-400/15 px-5 py-2.5 text-sm font-bold text-amber-200 transition hover:bg-amber-400/25"
            >
              <span>→</span>
              <span>العودة إلى قائمة الشهداء</span>
            </a>
          </article>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>
          {saint.name} — {CHURCH_CONTEXT.churchName}
        </title>
        <meta name="description" content={saint.summary} />
      </Head>

      <main className="min-h-screen  px-4 py-8 sm:px-6">
        <article
          dir="rtl"
          className="mx-auto w-[97%] overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-b from-[#7E1215] via-[#050c1d] to-[#04070e] text-white shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
        >
          <div className="h-1.5 w-full bg-gradient-to-l from-amber-200 via-amber-400 to-blue-500" />

          <header className="border-b border-white/10 px-6 py-8 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
           

              <div className="flex flex-wrap items-center gap-2">
                
                {saint.feastOrDate && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-blue-100">
                    {saint.feastOrDate}
                  </span>
                )}
              </div>
            </div>

            <p className="mt-6 text-xs font-semibold text-amber-300/90">
              {CHURCH_CONTEXT.churchName} — {CHURCH_CONTEXT.pageTitle}
            </p>

            <h1 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl">
              {saint.name}
            </h1>

            {saint.shortTitle && (
              <p className="mt-2 text-sm font-bold text-amber-300">
                {saint.shortTitle}
              </p>
            )}

            <p className="mt-4 text-base leading-8 text-slate-200/90">
              {saint.summary}
            </p>

            {saint.isIncomplete && (
              <div
                role="status"
                className="mt-5 rounded-2xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
              >
                هذه السيرة غير مكتملة حاليًا في ملف البيانات، ويمكن استكمالها بسهولة داخل{' '}
                <code className="rounded bg-black/40 px-1.5 py-0.5 text-amber-200">
                  saints.data.ts
                </code>
                .
              </div>
            )}
          </header>

          {saint.sections.length > 1 && (
            <nav
              aria-label="أقسام السيرة"
              className="border-b border-white/10 bg-black/25 px-6 py-4 sm:px-10"
            >
              <div className="flex flex-wrap gap-2">
                {saint.sections.map((section, index) => (
                  <a
                    key={`${saint.id}-nav-${index}`}
                    href={`#section-${index}`}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-amber-300/50 hover:text-amber-200"
                  >
                    {section.heading}
                  </a>
                ))}
              </div>
            </nav>
          )}

          <div className="space-y-9 px-6 py-8 sm:px-10">
            {saint.sections.map((section, index) => (
              <section
                key={`${saint.id}-sec-${index}`}
                id={`section-${index}`}
                className="scroll-mt-6"
              >
                <h2 className="mb-4 flex items-center gap-3 text-xl font-extrabold text-amber-300 sm:text-2xl">
                  <span className="h-6 w-1 rounded-full bg-amber-400" />
                  <span>{section.heading}</span>
                </h2>

                <div className="space-y-4 text-[16px] leading-9 text-slate-100/95">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={`${saint.id}-p-${index}-${pIndex}`}>{paragraph}</p>
                  ))}
                </div>

                {section.quotes && section.quotes.length > 0 && (
                  <div className="mt-5 space-y-3">
                    {section.quotes.map((quote, qIndex) => (
                      <blockquote
                        key={`${saint.id}-q-${index}-${qIndex}`}
                        className="rounded-xl border-r-4 border-amber-400 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold leading-8 text-amber-100"
                      >
                        «{quote}»
                      </blockquote>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {saint.sources && saint.sources.length > 0 && (
              <section className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <h3 className="text-sm font-extrabold text-amber-300">
                  المراجع والمصادر
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pr-5 text-sm text-slate-300">
                  {saint.sources.map((source, sIndex) => (
                    <li key={`${saint.id}-src-${sIndex}`}>{source}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <footer className="flex flex-col justify-between gap-4 border-t border-white/10 bg-black/30 px-6 py-5 sm:flex-row sm:items-center sm:px-10">
            {navigation.prevSaint ? (
              <a
                href={`${BASE_PATH}/${navigation.prevSaint.slug}`}
                onClick={(e) =>
                  handleNavigate(e, `${BASE_PATH}/${navigation.prevSaint!.slug}`)
                }
                className="group flex flex-col rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-right transition hover:border-amber-300/50"
              >
                <span className="text-xs text-slate-400">السيرة السابقة</span>
                <span className="mt-0.5 text-sm font-bold text-white group-hover:text-amber-200">
                  → {navigation.prevSaint.name}
                </span>
              </a>
            ) : (
              <span />
            )}

            {navigation.nextSaint ? (
              <a
                href={`${BASE_PATH}/${navigation.nextSaint.slug}`}
                onClick={(e) =>
                  handleNavigate(e, `${BASE_PATH}/${navigation.nextSaint!.slug}`)
                }
                className="group flex flex-col rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-amber-300/50"
              >
                <span className="text-xs text-slate-400">السيرة التالية</span>
                <span className="mt-0.5 text-sm font-bold text-white group-hover:text-amber-200">
                  {navigation.nextSaint.name} ←
                </span>
              </a>
            ) : (
              <span />
            )}
          </footer>
        </article>
      </main>
    </>
  );
}