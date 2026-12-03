import { useRef } from 'react'
import NetworkBackground from './components/NetworkBackground'
import { I, SV, EX, SK, PJ, GH, LI } from './data'
import { ICONS } from './icons'


const Icon = ({ svg }: { svg: string }) => (
  <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: svg }} />
)

const Badge = ({ k, size = '' }: { k: string; size?: '' | 'm' | 'l' }) => {
  const [Ic, color] = ICONS[k]
  return <span className={`c ${size}`} style={{ color }}><Ic /></span>
}

const NAV = ['About', 'Services', 'Experiences', 'Skills', 'Projects', 'Contact']

const HERO_LINKS: [string, string][] = [
  [GH, I.gh], ['mailto:anmolgangawat28@gmail.com', I.ml], [LI, I.li], ['tel:+919773527542', I.ph],
]

const CONTACTS: [string, string, string][] = [
  [GH, I.gh, 'Anmol-Gangawat'],
  [LI, I.li, 'anmol-gangawat'],
  ['tel:+919773527542', I.ph, '+91 9773527542'],
  ['mailto:anmolgangawat28@gmail.com', I.ml, 'anmolgangawat28@gmail.com'],
  ['#contact', I.pin, 'New Delhi, India'],
]

export default function App() {
  const track = useRef<HTMLDivElement>(null)

  const slide = (dir: number) => {
    const t = track.current
    if (!t || !t.firstElementChild) return
    t.scrollBy({ left: dir * ((t.firstElementChild as HTMLElement).offsetWidth + 30), behavior: 'smooth' })
  }

  return (
    <>
      <nav>
        {NAV.map(n => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
       <a href="/Anmol_Gangawat_MERN_Developer_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
      </nav>

      <section id="about">
        <NetworkBackground />
        <h1 className="hi">Hi there, I am <span className="nm">Anmol Gangawat.</span></h1>
        <p className="roles">MERN Stack Developer 💻 Senior Full-Stack 🛠️ React Native 📱 Freelancer 🤝</p>
        <a
          className="btn"
          href="https://wa.me/919773527542?text=Hi%20Anmol%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk."
          target="_blank"
          rel="noopener noreferrer"
        >
          Let’s Talk
        </a>
        <div className="follow">
          Follow me here
          <div className="sq">
            {HERO_LINKS.map(([href, svg]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"><Icon svg={svg} /></a>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="dots">
        <div className="wrap">
          <h2>Services</h2>
          <div className="cards2">
            {SV.map(([title, keys, text]) => (
              <div className="svc" key={title}>
                <div className="circs">
                  {keys.map((k, i) => <Badge key={k} k={k} size={i === 2 ? 'l' : i === 1 || i === 3 ? 'm' : ''} />)}
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experiences" className="grid">
        <div className="wrap">
          <h2>Experiences</h2>
          <div className="tl">
            {EX.map(([date, title, company, bullets]) => (
              <div className="job" key={date + title}>
                <div className="dot" />
                <div className="jb">
                  <div className="date">{date}</div>
                  <div>
                    <h3>{title}</h3>
                    <div className="co">{company}</div>
                    <ul>{bullets.map(b => <li key={b}>{b}</li>)}</ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="dots">
        <div className="wrap">
          <h2>Skills</h2>
          <div className="skg">
            {SK.map(([group, items]) => (
              <div className="sk" key={group}>
                <h3>{group}</h3>
                <div className="it">
                  {items.map(([label, k]) => {
                    const [Ic, color] = ICONS[k]
                    return (
                      <div className="i" key={label}>
                        <b style={{ color }}><Ic /></b>{label}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="grid">
        <div className="wrap">
          <h2>Recent Works</h2>
          <div className="trk" ref={track}>
           {PJ.map(([name, k, text, tags, url]) => (
              <div className="pj" key={name}>
                <Badge k={k} />
                <h3>{name}</h3>
                <span className="pub">Production</span>
                <div className="ic">
                  <a href={GH} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon svg={I.gh} /></a>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name}`}><Icon svg={I.eye} /></a>
                </div>
                <p>{text}</p>
                <div className="tg">{tags.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="ctl">
            <button type="button" onClick={() => slide(-1)}>Prev</button>
            <button type="button" onClick={() => slide(1)}>Next</button>
          </div>
        </div>
      </section>

      <section id="contact" className="dots">
        <div className="wrap">
          <h2>Get in Touch</h2>
          <div className="ct">
            {CONTACTS.map(([href, svg, label]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"><Icon svg={svg} /><span>{label}</span></a>
            ))}
          </div>
          <div className="av">I’m <span>available</span> for freelancing.</div>
        </div>
      </section>

      <button id="up" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <svg className="s" viewBox="0 0 24 24"><path d="M12 20V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  )
}
