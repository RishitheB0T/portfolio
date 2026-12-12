import { StepPlot } from './StepPlot'
import { MarkSmall, YinYang } from './YinYang'
import { useReveal } from './reveal'
import { about, alsoOnGithub, facts, groups, links, person, tools, type Project } from './data/content'

function Entry({ p }: { p: Project }) {
  return (
    <article className="entry" data-reveal>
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
      {p.plot && (
        <div className="entry-figure">
          <StepPlot />
        </div>
      )}
    </article>
  )
}

function Group({ id, title, note, items }: { id: string; title: string; note: string; items: Project[] }) {
  return (
    <section className="group" aria-labelledby={id}>
      <div data-reveal>
        <h3 id={id}>{title}</h3>
        <p className="note">{note}</p>
      </div>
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
    <dl className="table" data-reveal>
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
  useReveal()
  return (
    <>
      <div className="backdrop" aria-hidden>
        <YinYang mode="scroll" />
      </div>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <header className="bar">
        <div className="wrap bar-inner">
          <a className="bar-name" href="#top">
            <MarkSmall />
            <span className="bar-label">{person.name}</span>
          </a>
          <nav aria-label="Sections">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <div className="content">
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
            <figure className="hero-portrait">
              <img src="./images/portrait-sketch.webp" width={745} height={707} alt="Pencil sketch of Rishikesh Kallapally" />
            </figure>
          </section>

          <section id="projects" className="section" aria-labelledby="projects-title">
            <h2 id="projects-title" data-reveal>
              Projects
            </h2>
            {groups.map((g) => (
              <div key={g.id}>
                <Group id={g.id} title={g.title} note={g.note} items={g.items} />
                {g.id === 'ai' && (
                  <p className="also" data-reveal>
                    Also on GitHub: <a href={alsoOnGithub.repo}>{alsoOnGithub.name}</a>, {alsoOnGithub.what} (
                    <a href={alsoOnGithub.demo}>live demo</a>).
                  </p>
                )}
              </div>
            ))}
          </section>

          <section id="about" className="section" aria-labelledby="about-title">
            <h2 id="about-title" data-reveal>
              About
            </h2>
            <p className="prose" data-reveal>
              {about}
            </p>
            <Table rows={facts} />
            <div data-reveal>
              <h3 className="tools-title">Tools</h3>
              <p className="note">What I have used in the projects above.</p>
            </div>
            <Table rows={tools} />
          </section>

          <section id="contact" className="section contact" aria-labelledby="contact-title">
            <h2 id="contact-title" data-reveal>
              Contact
            </h2>
            <p className="prose">Email is the quickest way to reach me.</p>
            <p className="links">
              <a href={`mailto:${links.email}`}>{links.email}</a>
              <a href={links.linkedin}>LinkedIn</a>
              <a href={links.github}>GitHub</a>
            </p>
          </section>
        </div>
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
