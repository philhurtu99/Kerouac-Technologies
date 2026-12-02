import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { linkGroups } from './content.js'
import { Icon } from './visuals.jsx'

export default function Liens() {
  useEffect(() => {
    document.title = 'Liens · Philippe Clément'
  }, [])

  return (
    <main className="links-page" id="contenu">
      <div className="links-wrap">
        <header className="links-head">
          <img className="links-avatar" src="/images/philippe.webp" alt="" width="96" height="96" />
          <h1>Philippe Clément</h1>
          <p>Développeur logiciel · Kerouac Technologies et Kerouac Productions</p>
        </header>

        {linkGroups.map((group) => {
          const links = group.links.filter((link) => link.href)
          if (!links.length) return null
          return (
            <section className="links-group" key={group.title} aria-labelledby={`g-${group.title}`}>
              <h2 id={`g-${group.title}`}>{group.title}</h2>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a className="link-row" href={link.href} rel={link.href.startsWith('http') ? 'noopener' : undefined}>
                      <span className="link-icon"><Icon name={link.icon} size={20} /></span>
                      <span className="link-text">
                        <strong>{link.label}</strong>
                        <small>{link.note}</small>
                      </span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <p className="links-foot"><a href="/">kerouactechnologies.ca</a></p>
      </div>
    </main>
  )
}
