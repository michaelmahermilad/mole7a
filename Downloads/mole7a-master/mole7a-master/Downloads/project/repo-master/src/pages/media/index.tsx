import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    FB?: {
      XFBML: {
        parse: (root?: HTMLElement | null, callback?: () => void) => void
      }
    }
  }
}

const videos = [
  'https://www.facebook.com/reel/951761357210074/',
  'https://www.facebook.com/reel/1768221320818787/',
  'https://www.facebook.com/100068620561703/videos/1915526612395469/',
  'https://www.facebook.com/reel/955960070226045/',
  'https://www.facebook.com/reel/1507572124427730/',
  'https://www.facebook.com/reel/1236537121557947/',
]

const facebookPage =
  'https://www.facebook.com/people/%D9%83%D9%86%D9%8A%D8%B3%D8%A9-%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%B9%D8%B0%D8%B1%D8%A7%D8%A1-%D9%85%D8%B1%D9%8A%D9%85-%D8%A7%D9%84%D9%85%D9%84%D9%8A%D8%AD%D8%A9/100068620561703/?sk=reels_tab'

function FacebookVideoCard({
  video,
  sdkReady,
  sdkError,
}: {
  video: string
  sdkReady: boolean
  sdkError: boolean
}) {
  const cardRef = useRef<HTMLElement>(null)
  const pluginRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px' }
    )

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const plugin = pluginRef.current
    if (!inView || !sdkReady || sdkError || !plugin || !window.FB) return

    let listeningForFrame = false
    const observer = new MutationObserver(() => {
      const iframe = plugin.querySelector('iframe')
      if (!iframe || listeningForFrame) return

      listeningForFrame = true
      iframe.addEventListener('load', () => setVideoLoaded(true), { once: true })
      iframe.addEventListener('error', () => setVideoLoaded(true), { once: true })
      observer.disconnect()
    })

    observer.observe(plugin, { childList: true, subtree: true })
    window.FB.XFBML.parse(plugin)
    return () => observer.disconnect()
  }, [inView, sdkReady, sdkError])

  const showPlayer = inView && sdkReady && !sdkError

  return (
    <article
      ref={cardRef}
      className="w-full max-w-[300px] rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-2 shadow-[0_8px_24px_rgba(74,54,34,0.06)] transition-shadow hover:shadow-[0_15px_40px_rgba(74,54,34,0.12)]"
    >
      <div className="relative min-h-[476px] overflow-hidden rounded-xl bg-[#f2eee7]">
        {showPlayer && (
          <div ref={pluginRef} className="flex justify-center">
            <div
              className="fb-video"
              data-href={video}
              data-width="267"
              data-show-text="false"
              data-allowfullscreen="true"
              data-adapt-container-width="true"
              data-lazy="true"
            >
              <div className="fb-xfbml-parse-ignore">
                <blockquote cite={video}>
                  <a href={video}>مشاهدة الفيديو على Facebook</a>
                </blockquote>
              </div>
            </div>
          </div>
        )}

        {!videoLoaded && !sdkError && (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#fbf8f1] text-center text-sm text-[#7E1215]"
          >
            {inView ? (
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-[#e5d9c3] border-t-[#7E1215]" />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9c9a8] bg-white text-xl text-[#b18a45]">
                ▶
              </span>
            )}
            <span>
              {inView
                ? 'جار تحميل الفيديو...'
                : 'سيظهر الفيديو عند الوصول إليه'}
            </span>
          </div>
        )}

        {sdkError && inView && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#fbf8f1] p-6 text-center">
            <a
              href={video}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7E1215] underline underline-offset-4"
            >
              تعذر تحميل الفيديو — شاهدوه على Facebook
            </a>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 py-3">
        <span className="text-sm text-[#b18a45]">✝</span>
        <span className="text-xs font-semibold text-[#7E1215] sm:text-sm">
          كلمات روحية
        </span>
        <span className="text-sm text-[#b18a45]">✝</span>
      </div>
    </article>
  )
}

export default function MediaPage() {
  const [sdkReady, setSdkReady] = useState(false)
  const [sdkError, setSdkError] = useState(false)

  return (
    <main dir="rtl" className="min-h-screen   pb-12 text-[#493f39]">
      <div id="fb-root" />
      <Script
        src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.2"
        strategy="afterInteractive"
        onReady={() => setSdkReady(true)}
        onError={() => setSdkError(true)}
      />

      <header className="w-[96%] m-auto mt-5 relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-[#7E1215] via-[#741114] to-[#5f0d10] px-5 py-12 text-white shadow-lg shadow-[#5f0d10]/10">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-[#f1d9a8]/10" />
        <div className="absolute -left-10 -top-14 h-52 w-52 rounded-full border border-[#f1d9a8]/10" />

        <div className="relative mx-auto max-[97%] text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#e2c78f]/45 bg-white/[0.06] text-3xl text-[#e2c78f]">
            ✝
          </div>
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#e2c78f]">
            كنيسة السيدة العذراء مريم المليحة
          </p>
          <h1 className="text-xl font-bold sm:text-xl">
            تابعوا خدماتنا الروحية عبر فيسبوك
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-8 text-white/80">
        مقاطع روحية و تعليمية و فعاليات الكنيسة عبر صفحتنا الرسمية على فيسبوك.
          </p>
          <div className="mx-auto mt-7 h-px w-24 bg-[#e2c78f]/80" />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-12">
        <div className="mb-8 text-center">
          <h2 className="text-xl font-bold text-[#7E1215] sm:text-2xl">
      
          </h2>
          <p className="mt-2 text-sm text-stone-500">
    لا تنسي الاشتراك في صفحتنا على فيسبوك لمتابعة كل جديد          </p>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <FacebookVideoCard
              key={video}
              video={video}
              sdkReady={sdkReady}
              sdkError={sdkError}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={facebookPage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-[#8b2635] bg-[#7b2534] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#7b2534]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#5e1927]"
          >
            <span>✝</span>
            <span>مشاهدة المزيد من الفيديوهات</span>
            <span>←</span>
          </a>
          <p className="mt-5 text-xs text-stone-500">
            نسعد بمتابعتكم ومشاركتكم معنا
          </p>
        </div>

        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-[#d9c9a8]" />
          <span className="text-lg text-[#b18a45]">✥</span>
          <span className="h-px w-16 bg-[#d9c9a8]" />
        </div>
      </section>
    </main>
  )
}
