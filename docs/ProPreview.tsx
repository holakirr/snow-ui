import commerce from './pro-commerce.png'
import crm from './pro-crm.png'
import settings from './pro-settings.png'
import './ProPreview.css'

const screens = {
  admin: {
    image: commerce,
    path: 'commerce',
    title: 'From a filtered order to a return',
    detail:
      'Open an order, check its payment and fulfilment status, then review returns.',
    link: 'Explore Pro commerce',
  },
  crm: {
    image: crm,
    path: 'crm',
    title: 'Who owns the next deal?',
    detail:
      'Filter the pipeline by owner and open a deal to see its contacts and company.',
    link: 'Explore Pro CRM',
  },
  saas: {
    image: settings,
    path: 'settings',
    title: 'Who still needs an invitation?',
    detail:
      'Review pending invitations, member roles and seats in use before changing the team plan.',
    link: 'Explore Pro settings',
  },
}

export function ProPreview({ starter }: { starter: keyof typeof screens }) {
  const screen = screens[starter]
  return (
    <a
      className="snow-pro-preview"
      target="_top"
      href={`https://pro.snow-ui.holakirr.com/react/${screen.path}#starter-${starter}`}
    >
      <img src={screen.image} alt="" loading="lazy" />
      <span>
        <strong>{screen.title}</strong>
        {screen.detail}
        <small>Paid template with sample data. Connect your own API.</small>
        <u>{screen.link} ↗</u>
      </span>
    </a>
  )
}
