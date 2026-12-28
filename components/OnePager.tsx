'use client'

import { onePager, profile } from '@/data/cv'
import { Reveal } from '@/components/Reveal'

export default function OnePager() {
  return (
    <section id="profile" className="section-pad">
      <div className="content-width">
        <Reveal>
          <p className="section-label">Profile</p>
          <h2 className="section-title mt-3">{onePager.headline}</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="body-copy mt-8 max-w-prose">{onePager.positioning}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Proof
          </h3>
          <ul className="mt-5 space-y-4">
            {onePager.proofs.map((proof) => (
              <li
                key={proof}
                className="border-l-2 border-accent pl-4 text-pretty text-base leading-relaxed text-ink"
              >
                {proof}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="body-copy mt-8 max-w-prose">{onePager.stack}</p>
          <p className="body-copy mt-4 max-w-prose">{onePager.availability}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={profile.onePagerPdf}
              download
              className="inline-flex items-center justify-center bg-accent px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white transition hover:bg-ink"
            >
              Download one-pager
            </a>
            <a
              href="/one-pager"
              className="inline-flex items-center justify-center border border-[color:var(--line)] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:border-accent hover:text-accent"
            >
              Open one-pager
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
