'use client'

import { about } from '@/data/cv'
import { Reveal } from '@/components/Reveal'

export default function Summary() {
  return (
    <section id="about" className="section-pad">
      <div className="content-width">
        <Reveal>
          <p className="section-label">About</p>
          <h2 className="section-title mt-3">The work, in short</h2>
        </Reveal>
        <div className="body-copy mt-10 max-w-prose space-y-5">
          <Reveal>
            <p>{about.lead}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <p>{about.body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
