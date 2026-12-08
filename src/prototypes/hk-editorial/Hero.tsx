import { useEffect, useState } from 'react'
import { slides } from './data'

const DURATION = 7000

export default function Hero() {
  const [i, setI] = useState(0)
  const s = slides[i]

  useEffect(() => {
    const t = window.setTimeout(() => setI((v) => (v + 1) % slides.length), DURATION)
    return () => window.clearTimeout(t)
  }, [i])

  return (
    <section id="top" aria-roledescription="carousel" aria-label="Landmark projects" className="pt-6 lg:pt-10">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-8">
          {/* Text column: comes after the photo on phone */}
          <div className="order-2 col-span-12 mt-8 flex flex-col lg:order-1 lg:col-span-4 lg:mt-0 lg:pb-2">
            <p className="text-[13px] font-medium text-[var(--mute)]">Landmark projects in the region</p>

            <div key={i} className="fade-in mt-6 lg:mt-10">
              <h1 className="display text-[30px] sm:text-[40px] xl:text-[50px]">{s.title}</h1>
              <p className="mt-6 max-w-[34ch] text-[17px] leading-[1.55] text-[var(--ink)]/80 lg:text-[18px]">{s.line}</p>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-5 text-[14px]">
                <div>
                  <dt className="text-[var(--mute)]">Location</dt>
                  <dd className="mt-1 font-medium">
                    {s.place}
                    {s.year && `, ${s.year}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--mute)]">Display</dt>
                  <dd className="mt-1 font-medium">{s.spec}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex items-center gap-6 lg:mt-auto lg:pt-10">
              <a href="#cases" className="rounded-[3px] bg-[var(--ink)] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[var(--red)]">
                See the project
              </a>
              <a href="#cases" className="ulink text-[14px] font-medium">
                All case studies
              </a>
            </div>
          </div>

          {/* Photo: bleeds off the right edge on desktop */}
          <div className="order-1 col-span-12 -mx-4 sm:-mx-10 lg:order-2 lg:col-span-8 lg:ml-0 lg:-mr-10 xl:-mr-16 min-[1440px]:mr-[calc((1440px-100vw)/2-64px)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--soft)] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(72vh,700px)]">
              {slides.map((sl, k) => (
                <img
                  key={sl.img}
                  src={sl.img}
                  alt={`${sl.title}, ${sl.place}`}
                  style={{ objectPosition: sl.pos }}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ${k === i ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <span className="numeral absolute bottom-0 left-0 bg-white pr-4 pt-3 text-[56px] text-[var(--ink)] sm:text-[80px] lg:text-[112px]" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Slide selector: four projects as a strip of ruled columns */}
        <div
          className="noscroll -mx-4 mt-10 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:mt-14"
        >
          <ol className="grid min-w-[640px] grid-cols-4 gap-6">
            {slides.map((sl, k) => (
              <li key={sl.title}>
                <button onClick={() => setI(k)} className="group block w-full text-left" aria-current={k === i}>
                  <span className="relative block h-[2px] bg-[var(--line)]">
                    {k === i && (
                      <span
                        key={i}
                        className="progress absolute inset-0 bg-[var(--red)]"
                        style={{ animationDuration: `${DURATION}ms` }}
                      />
                    )}
                    {k < i && <span className="absolute inset-0 bg-[var(--ink)]" />}
                  </span>
                  <span className="mt-4 flex items-baseline gap-3">
                    <span className="text-[12px] tabular-nums text-[var(--mute)]">{String(k + 1).padStart(2, '0')}</span>
                    <span className={`text-[15px] font-medium transition-colors ${k === i ? 'text-[var(--ink)]' : 'text-[var(--ink)]/50 group-hover:text-[var(--ink)]'}`}>
                      {sl.title}
                    </span>
                  </span>
                  <span className="mt-1 block pl-[30px] text-[13px] text-[var(--mute)]">{sl.place}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
