import type { Metadata } from 'next'

import { onePager, profile } from '@/data/cv'

export const metadata: Metadata = {
  title: `${profile.name} | One-pager`,
  description: onePager.positioning,
  alternates: {
    canonical: `${profile.siteUrl}/one-pager`,
  },
}

export default function OnePagerPage() {
  return (
    <main className="section-pad">
      <article className="content-width max-w-3xl">
        <p className="section-label">One-pager</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg text-ink">
          {profile.title} · {profile.location}
        </p>
        <p className="mt-2 font-mono text-sm text-ink-muted">
          {profile.email} · {profile.phone}
        </p>
        <h2 className="mt-10 font-display text-2xl tracking-tight text-ink">
          {onePager.headline}
        </h2>
        <p className="body-copy mt-4">{onePager.positioning}</p>
        <h3 className="mt-8 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Proof
        </h3>
        <ul className="mt-4 space-y-3">
          {onePager.proofs.map((proof) => (
            <li key={proof} className="body-copy">
              {proof}
            </li>
          ))}
        </ul>
        <p className="body-copy mt-8">{onePager.stack}</p>
        <p className="body-copy mt-4">{onePager.availability}</p>
        <p className="mt-8">
          <a href={profile.onePagerPdf} download className="text-accent underline">
            Download PDF
          </a>
          {' · '}
          <a href={profile.resumePdf} download className="text-accent underline">
            Download resume
          </a>
          {' · '}
          <a href="/" className="text-accent underline">
            Back to the site
          </a>
        </p>
      </article>
    </main>
  )
}
