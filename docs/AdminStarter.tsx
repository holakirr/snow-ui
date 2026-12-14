'use client'

import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@holakirr/snow-ui'
import { useState } from 'react'
import './AdminStarter.css'

const orders = [
  {
    id: 1086,
    day: 'Sun',
    item: 'Field journal',
    amount: 42,
    status: 'Packing',
  },
  { id: 1085, day: 'Sat', item: 'Task lamp', amount: 128, status: 'Shipped' },
  { id: 1084, day: 'Fri', item: 'Canvas tote', amount: 56, status: 'Packing' },
  { id: 1083, day: 'Thu', item: 'Desk shelf', amount: 145, status: 'Shipped' },
  { id: 1082, day: 'Wed', item: 'Oak tray', amount: 86, status: 'Shipped' },
  {
    id: 1081,
    day: 'Tue',
    item: 'Studio chair',
    amount: 216,
    status: 'Packing',
  },
  { id: 1080, day: 'Mon', item: 'Clock', amount: 92, status: 'Shipped' },
]
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const total = (rows: typeof orders) =>
  rows.reduce((sum, row) => sum + row.amount, 0)
const sales = week.map((day) =>
  total(orders.filter((order) => order.day === day)),
)
const peak = Math.max(1, ...sales)

export function AdminStarter() {
  const [dark, setDark] = useState(false)
  const [view, setView] = useState('Overview')
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const rows = orders.filter(
    (order) =>
      (filter === 'All' || order.status === filter) &&
      `#${order.id} ${order.item}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <div className="snow-starter" data-theme={dark ? 'dark' : 'light'}>
      <header>
        <strong>
          <span aria-hidden="true">✳</span> Atelier
        </strong>
        <nav aria-label="Store">
          {['Overview', 'Orders'].map((tab) => (
            <button
              type="button"
              key={tab}
              aria-pressed={tab === view}
              onClick={() => setView(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
        <button
          type="button"
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
        >
          Dark mode
        </button>
      </header>
      <section aria-label="Store dashboard">
        {view === 'Overview' && (
          <>
            <div className="ss-line">
              <h2>Overview</h2>
              <small>Sample week · USD</small>
            </div>
            <div className="ss-stats">
              {[
                ['Revenue', `$${total(orders)}`],
                ['Orders', orders.length],
                [
                  'To pack',
                  orders.filter((o) => o.status === 'Packing').length,
                ],
              ].map(([label, value]) => (
                <Card variant="block" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </Card>
              ))}
            </div>
            <figure>
              <figcaption>Daily revenue</figcaption>
              <div className="ss-chart">
                {week.map((day, i) => (
                  <div key={day}>
                    <small>${sales[i]}</small>
                    <i
                      style={{
                        height: Math.round((96 * (sales[i] ?? 0)) / peak),
                      }}
                    />
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </figure>
          </>
        )}
        <div className="ss-line">
          <h2>Orders</h2>
          <small role="status">
            {rows.length} of {orders.length} orders
          </small>
        </div>
        <div className="ss-tools">
          <input
            type="search"
            aria-label="Search orders"
            placeholder="Product or order number"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            aria-label="Order status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {['All', 'Packing', 'Shipped'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="ss-scroll">
          <Table aria-label="Weekly orders">
            <TableHeader>
              <TableRow>
                {['Order', 'Product', 'Status', 'Total'].map((h) => (
                  <TableHead key={h} scope="col">
                    {h}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((o) => (
                <TableRow key={o.id}>
                  <TableCell>#{o.id}</TableCell>
                  <TableCell>{o.item}</TableCell>
                  <TableCell>
                    <span data-state-name={o.status}>{o.status}</span>
                  </TableCell>
                  <TableCell>${o.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {!rows.length && (
          <p>
            No matching orders.{' '}
            <button
              type="button"
              onClick={() => {
                setFilter('All')
                setQuery('')
              }}
            >
              Clear filters
            </button>
          </p>
        )}
      </section>
    </div>
  )
}
