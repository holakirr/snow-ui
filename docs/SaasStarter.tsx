'use client'

import { Button, Card, Input } from '@holakirr/snow-ui'
import { useId, useState } from 'react'
import './SaasStarter.css'

const team = [
  { id: 1, name: 'Nina Park', role: 'Owner' },
  { id: 2, name: 'Mika Chen', role: 'Editor' },
  { id: 3, name: 'Sam Reed', role: 'Viewer' },
]
const guests = ['Alex Bell', 'Kim Shah', 'Nora Lane']

export function SaasStarter() {
  const fieldId = useId()
  const [members, setMembers] = useState(team)
  const [workspace, setWorkspace] = useState('Atelier')
  const [annual, setAnnual] = useState(false)
  const [dark, setDark] = useState(false)
  const seats = members.filter((m) => m.role !== 'Viewer').length
  const next = guests.find((name) => !members.some((m) => m.name === name))
  const rate = annual ? 8 : 10
  const total = seats * rate * (annual ? 12 : 1)
  return (
    <section
      aria-label="Workspace demo"
      data-theme={dark ? 'dark' : 'light'}
      className="snow-saas"
    >
      <header>
        <div>
          <small>Workspace settings</small>
          <h2>{workspace.trim() || 'Untitled workspace'}</h2>
        </div>
        <Button
          type="button"
          variant="borderless"
          onClick={() => setDark(!dark)}
        >
          {dark ? 'Light' : 'Dark'} mode
        </Button>
      </header>
      <div className="ss-grid">
        <div className="ss-team">
          <label htmlFor={fieldId}>
            Workspace name
            <Input
              id={fieldId}
              value={workspace}
              maxLength={48}
              onChange={(e) => setWorkspace(e.target.value)}
            />
          </label>
          <header>
            <h3>Team · {members.length}</h3>
            <Button
              type="button"
              variant="filled"
              disabled={!next}
              onClick={() => {
                if (next)
                  setMembers([
                    ...members,
                    {
                      id: 4 + guests.indexOf(next),
                      name: next,
                      role: 'Editor',
                    },
                  ])
              }}
            >
              Add sample member
            </Button>
          </header>
          <ul>
            {members.map((m) => (
              <li key={m.id}>
                <span>{m.name}</span>
                {m.role === 'Owner' ? (
                  <strong>Owner</strong>
                ) : (
                  <select
                    aria-label={`Role for ${m.name}`}
                    value={m.role}
                    onChange={(e) => {
                      const role = e.target.value
                      setMembers(
                        members.map((person) =>
                          person.id === m.id ? { ...person, role } : person,
                        ),
                      )
                    }}
                  >
                    <option>Editor</option>
                    <option>Viewer</option>
                  </select>
                )}
              </li>
            ))}
          </ul>
        </div>
        <Card variant="block">
          <div className="ss-bill">
            <h3>Plan estimate</h3>
            <div className="ss-period">
              {['Monthly', 'Annual'].map((period) => (
                <Button
                  type="button"
                  key={period}
                  aria-pressed={annual === (period === 'Annual')}
                  variant={
                    annual === (period === 'Annual') ? 'filled' : 'borderless'
                  }
                  onClick={() => setAnnual(period === 'Annual')}
                >
                  {period}
                </Button>
              ))}
            </div>
            <div role="status" aria-atomic="true">
              <div>
                <b>${total}</b> / {annual ? 'year' : 'month'}
              </div>
              {seats} paid {seats === 1 ? 'seat' : 'seats'} × ${rate} ×{' '}
              {annual ? '12 months' : '1 month'}
            </div>
            <p>Owners and editors use paid seats. Viewers are free.</p>
            <strong>
              {annual ? 'You save' : 'Save'} ${seats * 24} a year with annual
              billing.
            </strong>
          </div>
        </Card>
      </div>
      <footer>
        <small>Demo only. No invites, payments or saved changes.</small>
        <Button
          type="button"
          onClick={() => {
            setMembers(team)
            setWorkspace('Atelier')
            setAnnual(false)
            setDark(false)
          }}
        >
          Reset demo
        </Button>
      </footer>
    </section>
  )
}
