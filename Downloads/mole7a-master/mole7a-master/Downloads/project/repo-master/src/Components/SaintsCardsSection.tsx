import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import {
  CHURCH_CONTEXT,
  SAINTS_DATA,
  type SaintRecord,
} from '../../src/saints.data';

export interface SaintsCardsSectionProps {
  saints?: SaintRecord[];
  /** بادئة المسار لصفحات الشهداء */
  basePath?: string;
  /** مدة الانتقال التلقائي على الموبايل بالمللي ثانية (افتراضي: 10000 = 10 ثوانٍ) */
  mobileIntervalMs?: number;
  /** سرعة الحركة المستمرة على الديسكتوب بالثواني (افتراضي: 42s) */
  desktopDurationSec?: number;
}

const MOBILE_BREAKPOINT_QUERY = '(max-width: 767px)';

export const SaintsCardsSection: React.FC<SaintsCardsSectionProps> = ({
  saints = SAINTS_DATA,
  basePath = '/saints',
  mobileIntervalMs = 10_000,
  desktopDurationSec = 42,
}) => {
  const router = useRouter();

  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  // مراقبة حجم الشاشة للتبديل بين وضع الموبايل والديسكتوب
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // سكرول تلقائي كل 10 ثوانٍ في الموبايل (بطاقة واحدة ظاهرة)
  useEffect(() => {
    if (!isMobile || isPaused || saints.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % saints.length);
    }, mobileIntervalMs);

    return () => window.clearInterval(timer);
  }, [isMobile, isPaused, saints.length, mobileIntervalMs]);

  // مزامنة السكرول الأفقي السلس داخل حاوية الموبايل
  useEffect(() => {
    if (!isMobile || !mobileTrackRef.current) return;
    const container = mobileTrackRef.current;
    const targetChild = container.children[activeIndex] as HTMLElement | undefined;
    if (targetChild) {
      container.scrollTo({
        left: targetChild.offsetLeft,
        behavior: 'smooth',
      });
    }
  }, [activeIndex, isMobile]);

  // تكرار القائمة للحركة الدائرية السلسة من اليمين إلى اليسار على الديسكتوب
  const loopedSaints = useMemo(() => [...saints, ...saints], [saints]);

  const handleCardClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    saint: SaintRecord
  ) => {
    event.preventDefault();
    void router.push(`${basePath}/${saint.slug}`);
  };

  const renderCard = (saint: SaintRecord, keyPrefix: string) => {
    const href = `${basePath}/${saint.slug}`;

    return (
      <a
        key={`${keyPrefix}-${saint.id}`}
        href={href}
        onClick={(e) => handleCardClick(e, saint)}
        dir="rtl"

        
        className="group relative flex h-full w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-b from-[#7E1215] via-[#07132c] to-[#05080f] p-6 text-right text-white shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/80 hover:shadow-[0_24px_55px_rgba(212,175,55,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 md:w-[360px]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-amber-200 via-amber-400 to-blue-400/60"
        />

        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
           

            {saint.feastOrDate && (
              <span className="text-xs font-medium text-blue-100/80">
                {saint.feastOrDate}
              </span>
            )}
          </div>

          <h3 className="text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-amber-200">
            {saint.name}
          </h3>

          {saint.shortTitle && (
            <p className="mt-1 text-xs font-semibold text-amber-300/90">
              {saint.shortTitle}
            </p>
          )}

          <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-200/90">
            {saint.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-amber-300">
          <span>قراءة السيرة الكاملة</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-1.5"
          >
            ←
          </span>
        </div>
      </a>
    );
  };

  return (
    <section
      dir="rtl"
      aria-label={CHURCH_CONTEXT.pageTitle}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-[#7E1215] py-10 my-10 text-white"
    >
      <style>{`
        @keyframes saintsMarqueeRtl {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(50%, 0, 0);
          }
        }
        .saints-marquee-track {
          display: flex;
          width: 90%;
          gap: 1.25rem;
          animation: saintsMarqueeRtl var(--marquee-duration, 42s) linear infinite;
          will-change: transform;
        }
        .saints-marquee-track[data-paused="true"] {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto mb-7 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5  ">
        <div>
          <p className="text-sm font-semibold tracking-wide text-amber-300/90  ">
            {CHURCH_CONTEXT.churchName}
          </p>
          <h2 className="mt-1 text-2xl font-black text-white  sm:text-3xl">
            {CHURCH_CONTEXT.pageTitle}
          </h2>
        </div>

        <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-slate-200">
          {saints.length} سير مقدسة
        </span>
      </div>

      {isMobile ? (
        <div className="px-5">
          <div
            ref={mobileTrackRef}
            className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {saints.map((saint) => (
              <div
                key={`mobile-wrap-${saint.id}`}
                className="w-full shrink-0 snap-center"
              >
                {renderCard(saint, 'mobile')}
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {saints.map((saint, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={`dot-${saint.id}`}
                  type="button"
                  aria-label={`الانتقال إلى ${saint.name}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    isCurrent
                      ? 'w-7 bg-amber-300'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <div className="relative w-full overflow-hidden px-2">
          <div
            data-paused={isPaused}
            style={
              {
                '--marquee-duration': `${desktopDurationSec}s`,
              } as React.CSSProperties
            }
            className="saints-marquee-track"
          >
            {loopedSaints.map((saint, idx) =>
              renderCard(saint, idx < saints.length ? 'a' : 'b')
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default SaintsCardsSection;