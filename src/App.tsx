import { StepPlot } from './StepPlot'
import { about, alsoOnGithub, embedded, facts, links, person, software, tools, type Project } from './data/content'

function Entry({ p }: { p: Project }) {
  return (
    <article className="entry">
      <div className="entry-main">
        <h4 className="entry-name">{p.repo ? <a href={p.repo}>{p.name}</a> : p.name}</h4>
        <p className="entry-meta">{p.meta}</p>
        <p className="entry-what">{p.what}</p>
        <p className="entry-stack">{p.stack}</p>
      </div>
      <dl className="spec">
        {p.spec.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

function Group({ id, title, note, items }: { id: string; title: string; note: string; items: Project[] }) {
  return (
    <section className="group" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <p className="note">{note}</p>
      <div className="entries">
        {items.map((p) => (
          <Entry key={p.name} p={p} />
        ))}
      </div>
    </section>
  )
}

function Table({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="table">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <header className="bar">
        <div className="wrap bar-inner">
          <a className="bar-name" href="#top">
            {person.name}
          </a>
          <nav aria-label="Sections">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="hero" aria-labelledby="name">
          <div className="hero-text">
            <h1 id="name">{person.name}</h1>
            <p className="lead">{person.lead}</p>
            <p className="sub">{person.sub}</p>
            <p className="links">
              <a href={links.github}>GitHub</a>
              <a href={links.linkedin}>LinkedIn</a>
              <a href={`mailto:${links.email}`}>Email</a>
            </p>
          </div>
          <StepPlot />
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <Group id="software" title="Software" note="Backend, full-stack and data projects." items={software} />
          <p className="also">
            Also on GitHub:{' '}
            {alsoOnGithub.map((a, i) => (
              <span key={a.name}>
                {i > 0 && ', and '}
                <a href={a.repo}>{a.name}</a>, {a.what}
                {a.demo && (
                  <>
                    {' '}
                    (<a href={a.demo}>live demo</a>)
                  </>
                )}
              </span>
            ))}
            .
          </p>
          <Group
            id="embedded"
            title="Embedded and control"
            note="Firmware and controllers for ARM Cortex-M4 microcontrollers."
            items={embedded}
          />
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <p className="prose">{about}</p>
          <Table rows={facts} />
          <h3 className="tools-title">Tools</h3>
          <p className="note">What I have used in the projects above.</p>
          <Table rows={tools} />
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <p className="prose">Open to software engineering internships and full-time roles.</p>
          <p className="links">
            <a href={`mailto:${links.email}`}>{links.email}</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
          </p>
        </section>
      </main>

      <footer className="wrap">
        <div className="foot">
          <p>
            {person.name}, 2026. <a href={links.source}>Source of this site</a>
          </p>
          <p>
            <code>git commit -m "final_v2_FINAL"</code>
          </p>
        </div>
      </footer>
    </>
  )
}
