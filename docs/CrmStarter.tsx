'use client'

import { Button, Card, Input } from '@holakirr/snow-ui'
import { useRef, useState } from 'react'
import './CrmStarter.css'

const stages = ['New', 'Proposal', 'Won'] as const
type Stage = (typeof stages)[number]
type Deal = {
  id: number
  company: string
  contact: string
  value: number
  stage: Stage
}
const initial: Deal[] = [
  { id: 1, company: 'Forma', contact: 'Nina Park', value: 3200, stage: 'New' },
  {
    id: 2,
    company: 'Studio West',
    contact: 'Alex Bell',
    value: 1800,
    stage: 'New',
  },
  {
    id: 3,
    company: 'Lumen',
    contact: 'Mika Chen',
    value: 4600,
    stage: 'Proposal',
  },
  {
    id: 4,
    company: 'Atlas',
    contact: 'Nora Lane',
    value: 2400,
    stage: 'Proposal',
  },
  {
    id: 5,
    company: 'Oak & Ink',
    contact: 'Sam Reed',
    value: 5200,
    stage: 'Won',
  },
  { id: 6, company: 'Kite', contact: 'Kim Shah', value: 800, stage: 'Won' },
]
const sum = (deals: Deal[]) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(deals.reduce((total, d) => total + d.value, 0))

export function CrmStarter() {
  const [deals, setDeals] = useState(initial)
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(false)
  const moved = useRef<number | null>(null)
  const term = query.trim().toLowerCase()
  const visible = deals.filter((d) =>
    `${d.company} ${d.contact}`.toLowerCase().includes(term),
  )
  return (
    <div className="snow-crm" data-theme={dark ? 'dark' : 'light'}>
      <div className="sc-row">
        <h2>Deal pipeline</h2>
        <Button
          type="button"
          variant="borderless"
          onClick={() => setDark(!dark)}
        >
          {dark ? 'Light mode' : 'Dark mode'}
        </Button>
      </div>
      <div className="sc-row">
        <div className="sc-search">
          <Input
            type="search"
            aria-label="Search deals"
            placeholder="Company or contact"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button
          variant="filled"
          size="md"
          type="button"
          onClick={() => {
            setDeals(initial)
            setQuery('')
          }}
        >
          Reset demo
        </Button>
      </div>
      <div role="status">
        {visible.length} of {deals.length} deals · Open{' '}
        {sum(visible.filter((d) => d.stage !== 'Won'))} · Won{' '}
        {sum(visible.filter((d) => d.stage === 'Won'))}
      </div>
      {visible.length === 0 ? (
        <p>
          No matching deals.{' '}
          <Button type="button" onClick={() => setQuery('')}>
            Clear search
          </Button>
        </p>
      ) : (
        <div className="sc-board">
          {stages.map((stage) => {
            const group = visible.filter((d) => d.stage === stage)
            return (
              <section key={stage} aria-label={stage}>
                <div className="sc-row">
                  <h3>
                    {stage} ({group.length})
                  </h3>
                  <strong>{sum(group)}</strong>
                </div>
                {group.length === 0 && <p>No deals here</p>}
                {group.map((deal) => (
                  <Card key={deal.id} variant="block">
                    <div className="sc-row">
                      <strong>{deal.company}</strong>
                      <span>{sum([deal])}</span>
                    </div>
                    <p>{deal.contact}</p>
                    <div className="sc-stage">
                      <select
                        ref={(node) => {
                          if (node && moved.current === deal.id) {
                            moved.current = null
                            node.focus()
                          }
                        }}
                        aria-label={`Stage for ${deal.company}`}
                        value={deal.stage}
                        onChange={(e) => {
                          const next = stages.find((s) => s === e.target.value)
                          if (!next) return
                          moved.current = deal.id
                          setDeals((current) =>
                            current.map((d) =>
                              d.id === deal.id ? { ...d, stage: next } : d,
                            ),
                          )
                        }}
                      >
                        {stages.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </Card>
                ))}
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
