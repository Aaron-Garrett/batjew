// Edit this list to change the cards on the page.
const SITES = [
  {
    title: 'Apologetics',
    blurb: 'Thoughtful, reasoned answers to the big questions about the Christian faith.',
    href: 'https://aaron-garrett.github.io/batjew_apologetics/',
    icon: 'shield',
  },
  {
    title: 'Bible Bits',
    blurb: 'Bite-sized reflections on Scripture for everyday life.',
    href: 'https://aaron-garrett.github.io/batjews_bible_bits/',
    icon: 'book',
  },
  {
    title: 'Books',
    blurb: 'Stories and writing, shared one chapter at a time.',
    href: 'https://aaron-garrett.github.io/batjews_books/',
    icon: 'pen',
  },
]

const ICONS = {
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.1 7.5 9.5 4.4-1.4 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10.5 5.3 8.5 4.8 5 4.8v13c3.5 0 5.5.5 7 1.7 1.5-1.2 3.5-1.7 7-1.7v-13c-3.5 0-5.5.5-7 1.7Z" />
      <path d="M12 6.5v13" />
    </>
  ),
  pen: (
    <>
      <path d="M4 20l1-4.5L16.5 4a1.9 1.9 0 0 1 2.7 0l.8.8a1.9 1.9 0 0 1 0 2.7L8.5 19 4 20Z" />
      <path d="m14.5 6 3.5 3.5" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  )
}

export default function App() {
  return (
    <div className="page">
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />

      <main className="hero">
        <p className="eyebrow">Welcome</p>
        <h1>
          Bat<span>Jew</span>
        </h1>
        <p className="tagline">Faith, Scripture, and stories — all in one place.</p>

        <nav className="cards" aria-label="BatJew sites">
          {SITES.map((site, i) => (
            <a
              key={site.title}
              className="card"
              href={site.href}
              style={{ '--delay': `${0.15 + i * 0.1}s` }}
            >
              <span className="icon-wrap">
                <Icon name={site.icon} />
              </span>
              <h2>{site.title}</h2>
              <p>{site.blurb}</p>
              <span className="visit">
                Visit
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          ))}
        </nav>
      </main>

      <footer className="footer">© {new Date().getFullYear()} BatJew</footer>
    </div>
  )
}
