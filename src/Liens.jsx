import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { links } from './content.js'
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

        <ul className="links-list">
          {links.map((link) => (
            <li key={link.label}>
              <a className="link-row" href={link.href} rel="noopener">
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

        <p className="links-foot"><a href="/">kerouactechnologies.ca</a></p>
      </div>
    </main>
  )
}
