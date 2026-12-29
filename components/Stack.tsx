'use client'

import { skills } from '@/data/cv'
import { Reveal } from '@/components/Reveal'

export default function Stack() {
  const groups = Object.entries(skills)

  return (
    <section id="stack" className="section-pad bg-paper-deep/60">
      <div className="content-width">
        <Reveal>
          <p className="section-label">Stack</p>
          <h2 className="section-title mt-3">The tools I use most</h2>
          <p className="body-copy mt-4 max-w-prose">
            A short list, kept in one place. I pick from this set according to
            the problem.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(([category, items], index) => (
            <Reveal key={category} delay={index * 0.04}>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {category}
                </h3>
                <ul className="mt-4 space-y-2">
                  {items.map((item) => (
                    <li key={item} className="text-base leading-snug text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
