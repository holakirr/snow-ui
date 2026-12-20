import {
  Button,
  Card,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@holakirr/snow-ui'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@holakirr/snow-ui/index.css'
import './styles.css'

const orders = [
  { id: 1086, item: 'Набор «Глина»', amount: 12800, shape: 1 },
  { id: 1085, item: 'Ваза «Линия»', amount: 9600, shape: 0 },
  { id: 1084, item: 'Кувшин «Мел»', amount: 5600, shape: 2 },
  { id: 1083, item: 'Ваза «Охра»', amount: 14500, shape: 0 },
  { id: 1082, item: 'Чаша «Лён»', amount: 8600, shape: 1 },
  { id: 1081, item: 'Сервиз «Дюна»', amount: 21600, shape: 2 },
  { id: 1080, item: 'Чаша «Коралл»', amount: 9200, shape: 1 },
]
const initial = [1085, 1083, 1082, 1080]
const days = ['Вс', 'Сб', 'Пт', 'Чт', 'Ср', 'Вт', 'Пн']
const money = (n: number) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽'
const total = (rows: typeof orders) =>
  money(rows.reduce((acc, r) => acc + r.amount, 0))
const key = 'forma.demo.v1'
function read() {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (
      Array.isArray(s?.sent) &&
      new Set(s.sent).size === s.sent.length &&
      s.sent.every((id: unknown) => orders.some((o) => o.id === id))
    )
      return { sent: s.sent as number[], dark: s.dark === true }
  } catch {}
  return { sent: initial, dark: false }
}
function Pot({ shape }: { shape: number }) {
  return (
    <svg
      className={'pot tone' + shape}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      {shape === 2 && (
        <ellipse
          cx="22"
          cy="16"
          rx="5"
          ry="6"
          fill="none"
          stroke="#996448"
          strokeWidth="2"
        />
      )}
      <path
        d={
          [
            'M12 5h8l-1 6c0 3 6 4 5 10q-1 6-8 6t-8-6c-1-6 5-7 5-10Z',
            'M4 13h24q-2 12-12 12T4 13',
            'M8 6h12l-1 6q8 11 0 14H11q-8-3 0-14Z',
          ][shape]
        }
        fill={['#b2785a', '#536b91', '#bb8e6d'][shape]}
      />
      <path
        d="M10 17q6 3 12 0M11 20q5 3 10 0"
        fill="none"
        stroke="white"
        opacity=".8"
      />
    </svg>
  )
}
function App() {
  const [{ sent, dark }, save] = useState(read)
  const [q, query] = useState(''),
    [filter, choose] = useState('all'),
    [notice, tell] = useState('')
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try {
      localStorage.setItem(key, JSON.stringify({ sent, dark }))
    } catch {
      tell('Сохранение в этом браузере отключено')
    }
  }, [sent, dark])
  const search = useRef<HTMLInputElement>(null)
  const term = q
    .trim()
    .replace(/^№\s*(?=\d)/, '')
    .toLowerCase()
  const rows = orders.filter(
    (o) =>
      (filter === 'all' || sent.includes(o.id) === (filter === 'sent')) &&
      (o.id + ' ' + o.item).toLowerCase().includes(term),
  )
  const clear = () => {
    query('')
    choose('all')
    tell('')
  }
  const count = orders.filter((o) => !sent.includes(o.id)).length
  return (
    <main>
      <header>
        <div className="brand">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            {[0, 30, 60, 90, 120, 150].map((angle) => (
              <ellipse
                key={angle}
                cx="15"
                cy="15"
                rx="4"
                ry="15"
                transform={'rotate(' + angle + ' 15 15)'}
                fill="currentColor"
              />
            ))}
          </svg>
          Форма
        </div>
        <span className="sub">Мастерская керамики</span>
        <div className="spacer" />
        <Button
          variant="borderless"
          onClick={() => {
            clear()
            save({ sent: initial, dark: false })
          }}
        >
          Сбросить демо
        </Button>
        <Button variant="filled" onClick={() => save({ sent, dark: !dark })}>
          {dark ? 'Светлая' : 'Тёмная'} тема
        </Button>
      </header>
      <section className="heading">
        <h1>Обзор заказов</h1>
        <span>14–20 декабря 2026</span>
      </section>
      <div className="cards">
        {[
          ['Выручка за неделю', total(orders)],
          ['На сборке', count],
          ['Отправлено', orders.length - count],
        ].map(([label, value], i) => (
          <Card key={label} variant="block" className={'metric m' + i}>
            <span>{label}</span>
            <strong>{value}</strong>
          </Card>
        ))}
        <Card variant="block" className="metric graph">
          <span>Выручка по дням</span>
          <div className="bars">
            {[...orders].reverse().map((o, i) => (
              <div
                key={o.id}
                title={money(o.amount)}
                aria-label={days[6 - i] + ' ' + money(o.amount)}
                role="img"
              >
                <i style={{ height: Math.round((42 * o.amount) / 21600) }} />
                {days[6 - i]}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <section className="panel">
        <div className="tools">
          <h2>Заказы</h2>
          <Input
            ref={search}
            className="search"
            type="search"
            placeholder="Номер или товар"
            aria-label="Поиск"
            value={q}
            onChange={(e) => {
              query(e.target.value)
              tell('')
            }}
          />
          <Select
            value={filter}
            onValueChange={(v) => {
              choose(v)
              tell('')
            }}
          >
            <SelectTrigger className="trigger" aria-label="Статус">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[
                ['all', 'Все статусы'],
                ['pack', 'На сборке'],
                ['sent', 'Отправлено'],
              ].map(([value, label]) => (
                <SelectItem value={value} key={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="summary" role="status">
          <span>Показано {rows.length} из 7</span>
          <b>Сумма {total(rows)}</b>
          {notice && <span>{notice}</span>}
        </div>
        <Table aria-label="Заказы">
          <TableHeader>
            <TableRow>
              {['Заказ', 'Товар', 'Сумма', 'Статус', 'Действие'].map((t) => (
                <TableHead key={t}>{t}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((o) => {
              const done = sent.includes(o.id)
              return (
                <TableRow key={o.id}>
                  <TableCell>№{o.id}</TableCell>
                  <TableCell>
                    <div className="product">
                      <Pot shape={o.shape} />
                      {o.item}
                    </div>
                  </TableCell>
                  <TableCell>{money(o.amount)}</TableCell>
                  <TableCell>
                    <span className={done ? 'badge done' : 'badge'}>
                      {done ? 'Отправлено' : 'На сборке'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button
                      aria-label={
                        (done ? 'Вернуть на сборку ' : 'Отправить ') + o.id
                      }
                      variant={done ? 'borderless' : 'filled'}
                      onClick={() => {
                        if (filter !== 'all') search.current?.focus()
                        save({
                          sent: done
                            ? sent.filter((id) => id !== o.id)
                            : [...sent, o.id],
                          dark,
                        })
                        tell(
                          '№' +
                            o.id +
                            (done ? ' снова на сборке' : ' отправлен'),
                        )
                      }}
                    >
                      {done ? 'На сборку' : 'Отправить'}
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
        {!rows.length && (
          <div className="empty">
            По этим условиям заказов нет.{' '}
            <Button
              onClick={() => {
                clear()
                search.current?.focus()
              }}
            >
              Очистить фильтры
            </Button>
          </div>
        )}
      </section>
      <footer>Snow UI · Данные для демонстрации</footer>
    </main>
  )
}
const root = document.getElementById('root')
if (!root) throw new Error('Missing root')
createRoot(root).render(<App />)
