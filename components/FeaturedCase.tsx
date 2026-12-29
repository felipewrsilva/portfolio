'use client'

import { proofs } from '@/data/cv'
import { Reveal } from '@/components/Reveal'

export default function FeaturedCase() {
  return (
    <section id="featured" className="section-pad bg-ink text-white">
      <div className="content-width">
        <Reveal>
          <p className="section-label-inverse">Selected work</p>
          <h2 className="mt-3 max-w-3xl text-balance font-display text-3xl tracking-tight md:text-4xl">
            Results I can stand behind
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-3">
          {proofs.map((proof, index) => (
            <Reveal key={proof.title} delay={index * 0.05}>
              <article>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/80">
                  {proof.client}
                </p>
                <h3 className="mt-3 text-balance font-display text-2xl tracking-tight">
                  {proof.title}
                </h3>
                <p className="mt-4 text-pretty text-base leading-relaxed text-white/90">
                  {proof.body}
                </p>
                <p className="mt-5 border-l-2 border-accent-soft pl-4 text-pretty text-base leading-relaxed text-white">
                  {proof.result}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
