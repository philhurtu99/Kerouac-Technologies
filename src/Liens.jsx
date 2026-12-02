import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { linkGroups, profileLinks } from './content.js'
import { Icon } from './visuals.jsx'

function LinkCard({ link }) {
  return (
    <a className="link-card" href={link.href} rel="noopener">
      <span className="link-preview">
        {link.preview === 'tile' ? (
          <span className="link-tile" aria-hidden="true">
            <Icon name={link.icon} size={40} />
            <em>{link.label}</em>
          </span>
        ) : (
          <img src={link.preview} alt="" loading="lazy" />
        )}
      </span>
      <span className="link-card-body">
        <strong>{link.label}<ArrowUpRight size={18} aria-hidden="true" /></strong>
        <span>{link.note}</span>
        <small>{link.domain}</small>
      </span>
    </a>
  )
}

function LinkRow({ link }) {
  return (
    <a className="link-row" href={link.href} rel="noopener">
      <span className="link-icon"><Icon name={link.icon} size={20} /></span>
      <span className="link-text">
        <strong>{link.label}</strong>
        <small>{link.note}</small>
      </span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  )
}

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

        <ul className="profile-links">
          {profileLinks.map((link) => (
            <li key={link.label}>
              <a className="profile-link" href={link.href} rel="noopener">
                <Icon name={link.icon} size={24} />
                <span>
                  <strong>{link.label}</strong>
                  <small>{link.handle}</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {linkGroups.map((group) => {
          const cards = group.links.filter((link) => link.preview)
          const rows = group.links.filter((link) => !link.preview)
          return (
            <section className="links-group" key={group.title} aria-labelledby={`g-${group.title}`}>
              <h2 id={`g-${group.title}`}>{group.title}</h2>
              <ul className={cards.length > 1 ? 'link-cards two' : 'link-cards'}>
                {cards.map((link) => <li key={link.label}><LinkCard link={link} /></li>)}
              </ul>
              {rows.length > 0 && (
                <ul className={rows.length > 1 ? 'link-rows two' : 'link-rows'}>
                  {rows.map((link) => <li key={link.label}><LinkRow link={link} /></li>)}
                </ul>
              )}
            </section>
          )
        })}

        <p className="links-foot"><a href="/">kerouactechnologies.ca</a></p>
      </div>
    </main>
  )
}
