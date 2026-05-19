const COLLECTIONS_LINKS = [
  { label: 'New Arrivals',   page: 'new-arrivals'  },
  { label: 'Kurta Sets',     page: 'collections',  cat: 'kurta-sets'    },
  { label: 'Sarees',         page: 'collections',  cat: 'sarees'        },
  { label: 'Heritage Edit',  page: 'heritage'      },
  { label: 'Accessories',    page: 'collections',  cat: 'accessories'   },
]

const INFO_LINKS = [
  { label: 'About Us',       page: 'about'            },
  { label: 'Sustainability', page: 'sustainability'   },
  { label: 'Size Guide',     page: 'size-guide'       },
  { label: 'Artisan Network',page: 'artisan-network'  },
  { label: 'Gift Cards',     page: 'gift-cards'       },
]

const SUPPORT_LINKS = [
  { label: 'Track Order',        page: 'track-order' },
  { label: 'Returns & Exchanges',page: 'returns'     },
  { label: 'Shipping Info',      page: 'shipping'    },
  { label: 'Contact Us',         page: 'contact'     },
  { label: 'FAQ',                page: 'faq'         },
]

const LEGAL_LINKS = [
  { label: 'Privacy Policy',page: 'privacy' },
  { label: 'Terms of Service',page:'terms'  },
  { label: 'Shipping Info', page: 'shipping'},
  { label: 'Returns',       page: 'returns' },
  { label: 'Sustainability',page: 'sustainability'},
]

function FooterLink({ link, onNavigate }) {
  const handleClick = () => {
    if (link.cat) {
      onNavigate(link.page, null, link.cat)
    } else {
      onNavigate(link.page)
    }
  }
  return <a onClick={handleClick}>{link.label}</a>
}

export default function Footer({ compact = false, onNavigate }) {
  // Fallback no-op if onNavigate not provided (some pages may not pass it)
  const nav = onNavigate || (() => {})

  if (compact) {
    return (
      <footer style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="foot-logo" style={{ fontSize: '1rem', margin: 0 }}>PhoolAura</div>
          <div className="foot-legal">
            {LEGAL_LINKS.map(l => (
              <a key={l.label} onClick={() => nav(l.page)} style={{ cursor: 'pointer' }}>{l.label}</a>
            ))}
          </div>
          <span style={{ fontSize: '.7rem' }}>© 2025 PhoolAura. Crafted with Grace.</span>
        </div>
      </footer>
    )
  }

  return (
    <footer>
      <div className="foot-top">
        <div>
          <div className="foot-logo">PhoolAura</div>
          <div className="foot-tag">Crafted with Grace</div>
          <p className="foot-desc">
            Rooted in Jaipur's textile traditions. Woven for the modern Indian woman who moves with intention and grace.
          </p>
        </div>

        <div className="foot-col">
          <h4>Collections</h4>
          <ul>
            {COLLECTIONS_LINKS.map(l => (
              <li key={l.label}><FooterLink link={l} onNavigate={nav} /></li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <h4>Information</h4>
          <ul>
            {INFO_LINKS.map(l => (
              <li key={l.label}><FooterLink link={l} onNavigate={nav} /></li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <h4>Support</h4>
          <ul>
            {SUPPORT_LINKS.map(l => (
              <li key={l.label}><FooterLink link={l} onNavigate={nav} /></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="foot-btm">
        <span>© 2025 PhoolAura. Crafted with Grace.</span>
        <div className="foot-legal">
          {LEGAL_LINKS.map(l => (
            <a key={l.label} onClick={() => nav(l.page)} style={{ cursor: 'pointer' }}>{l.label}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
