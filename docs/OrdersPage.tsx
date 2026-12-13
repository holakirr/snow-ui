'use client'

import {
  Card,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@holakirr/snow-ui'
import { useState } from 'react'

const orders = [
  { id: '1084', item: 'Desk lamp', status: 'Packing' },
  { id: '1083', item: 'Notebook', status: 'Shipped' },
  { id: '1082', item: 'Pen set', status: 'Packing' },
]

export function OrdersPage() {
  const [packingOnly, setPackingOnly] = useState(false)
  const rows = packingOnly
    ? orders.filter((order) => order.status === 'Packing')
    : orders

  return (
    <Card variant="block">
      <h2>Orders</h2>
      <label>
        <input
          type="checkbox"
          checked={packingOnly}
          onChange={(event) => setPackingOnly(event.target.checked)}
        />{' '}
        Show orders to pack
      </label>
      <Table>
        <TableCaption aria-live="polite">
          Showing {rows.length} of {orders.length} orders
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Order</TableHead>
            <TableHead scope="col">Item</TableHead>
            <TableHead scope="col">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((order) => (
            <TableRow key={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell>{order.item}</TableCell>
              <TableCell>{order.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
