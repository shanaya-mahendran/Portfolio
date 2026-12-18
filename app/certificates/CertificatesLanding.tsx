import Link from 'next/link'
import CertificatesWall, { type WallEntry } from './CertificatesWall'

type Props = {
  entries: WallEntry[]
  showPrivacyLine: boolean
  statsLine: string | null
}

export default function CertificatesLanding({ entries, showPrivacyLine, statsLine }: Props) {
  return (
    <div className="certificates-landing">
      <header className="cl-head">
        <h1 className="cl-heading">Certificates</h1>
        <p className="cl-line">
          Courses, programmes and awards from my studies and work, kept together in one place.
        </p>
        {statsLine && <p className="cl-line cl-stats">{statsLine}</p>}
      </header>

      <section className="cl-section cl-folder" aria-labelledby="cl-folder-heading">
        <div className="cl-section-head">
          <h2 id="cl-folder-heading" className="cl-h2">
            Read them one by one
          </h2>
          <p className="cl-sub">
            Open the folder and turn the pages. Select any certificate to read it up close.
          </p>
        </div>
        <div className="cl-folder-panel">
          <iframe
            className="cl-folder-frame"
            src="/certificate-folder/index.html"
            title="Certificate folder"
          />
        </div>
      </section>

      <CertificatesWall entries={entries} showPrivacyLine={showPrivacyLine} />

      <section className="cl-section cl-closing" aria-labelledby="cl-closing-heading">
        <div className="cl-section-head">
          <h2 id="cl-closing-heading" className="cl-h2">
            Where I used these skills
          </h2>
          <p className="cl-sub">The learning above shows up in the work below.</p>
        </div>
        <div className="cl-links">
          <Link className="cl-link-btn" href="/projects">
            See projects
          </Link>
          <Link className="cl-link-btn" href="/skills">
            See skills
          </Link>
          <Link className="cl-link-btn" href="/contact">
            Contact me
          </Link>
        </div>
      </section>
    </div>
  )
}
