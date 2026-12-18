import admin from './admin-starter.png'
import crm from './crm-starter.png'
import saas from './saas-starter.png'
import './StarterGallery.css'

const demos = [
  {
    name: 'Admin',
    slug: 'admin',
    image: admin,
    task: 'Filter seven orders and compare the subtotal with weekly revenue.',
    pro: 'Order details and returns',
    path: 'commerce',
  },
  {
    name: 'CRM',
    slug: 'crm',
    image: crm,
    task: 'Move a deal to Won and watch both pipeline totals change.',
    pro: 'Contacts and forecasts',
    path: 'crm',
  },
  {
    name: 'SaaS',
    slug: 'saas',
    image: saas,
    task: 'Change a teammate’s role and see how much the next bill would be.',
    pro: 'Settings and invitations',
    path: 'settings',
  },
]
export function StarterGallery() {
  return (
    <div className="snow-gallery">
      {demos.map((item) => (
        <section key={item.slug}>
          <a
            className="sg-demo"
            target="_top"
            href={`/?path=/docs/guides-${item.slug}-starter--docs`}
          >
            <img alt="" src={item.image} />
            <span>
              {item.name} Starter <span aria-hidden="true">→</span>
            </span>
          </a>
          <p>{item.task}</p>
          <a
            className="sg-pro"
            target="_top"
            href={`https://pro.snow-ui.holakirr.com/react/${item.path}#starter-${item.slug}`}
          >
            Pro · {item.pro} ↗
          </a>
        </section>
      ))}
    </div>
  )
}
