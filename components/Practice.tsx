'use client'

import { practice } from '@/data/cv'
import { Reveal } from '@/components/Reveal'

export default function Practice() {
  return (
    <section id="practice" className="section-pad bg-paper-deep/60">
      <div className="content-width">
        <Reveal>
          <p className="section-label">How I work</p>
          <h2 className="section-title mt-3">Clear problem. Right-sized fix.</h2>
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {practice.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="body-copy mt-3">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
