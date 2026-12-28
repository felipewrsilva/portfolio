'use client'

import { cases } from '@/data/cv'
import { Reveal } from '@/components/Reveal'

const labels = [
  { key: 'problem', label: 'Problem' },
  { key: 'constraint', label: 'Constraint' },
  { key: 'approach', label: 'Approach' },
  { key: 'tradeOff', label: 'Trade-off' },
  { key: 'result', label: 'Result' },
] as const

export default function FeaturedCase() {
  return (
    <section id="featured" className="section-pad bg-ink text-white">
      <div className="content-width">
        <Reveal>
          <p className="section-label-inverse">Selected work</p>
          <h2 className="mt-3 max-w-3xl text-balance font-display text-3xl tracking-tight md:text-4xl">
            Production cases with the numbers already on the resume
          </h2>
        </Reveal>

        <div className="mt-14 space-y-20">
          {cases.map((study, caseIndex) => (
            <article key={study.id} id={study.id}>
              <Reveal delay={caseIndex * 0.03}>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/80">
                  {study.client} · {study.industry}
                </p>
                <h3 className="mt-3 max-w-3xl text-balance font-display text-2xl tracking-tight md:text-3xl">
                  {study.title}
                </h3>
              </Reveal>

              <div className="mt-10 max-w-3xl space-y-8">
                {labels.map((section, index) => (
                  <Reveal key={section.key} delay={index * 0.03}>
                    <div>
                      <h4 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-soft">
                        {section.label}
                      </h4>
                      <p className="mt-3 text-pretty text-base leading-relaxed text-white/90">
                        {study[section.key]}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.08}>
                <h4 className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-soft">
                  Outcomes
                </h4>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {study.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="border-l-2 border-accent-soft pl-4 text-pretty text-base leading-relaxed text-white"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
