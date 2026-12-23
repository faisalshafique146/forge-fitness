import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  available,
  bookingStatus,
  clubs,
  demoReducer,
  filterSessions,
  remaining,
  sample,
  sessions,
  times,
  trialDays,
  types,
  validate,
} from '../src/data/fitness.js'

test('all 560 filter combinations return exactly the matching fixtures in time order', () => {
  assert.equal(sessions.length, 8)
  for (let day = 8; day <= 14; day++) {
    for (const club of ['', ...Object.keys(clubs)]) {
      for (const type of ['', ...Object.keys(types)]) {
        for (const level of ['', 'Beginner', 'Intermediate', 'All levels']) {
          const results = filterSessions({ day, club, type, level })
          const matches = sessions.filter(
            (s) =>
              s.day === day &&
              Object.entries({ club, type, level }).every(([key, value]) => !value || value === s[key]),
          )
          assert.deepEqual(
            results,
            matches.sort((a, b) => a.time.localeCompare(b.time)),
          )
        }
      }
    }
  }
})

test('public, unknown, full, restricted and duplicate requests cannot book', () => {
  const book = (state, id) => demoReducer(state, { type: 'book', id })
  assert.equal(book(null, 's1'), null)
  const initial = demoReducer(null, { type: 'enter' })
  for (const id of ['bad', 's2', 's3', 's4', 's7', 's8']) assert.deepEqual(book(initial, id), [])
  const booked = book(initial, 's1')
  assert.deepEqual(book(booked, 's1'), ['s1'])
  assert.equal(bookingStatus(sessions[0], booked), 'booked')
  assert.equal(remaining(sessions[0], booked), 2)
  const both = book(booked, 's5')
  const cancelled = demoReducer(both, { type: 'cancel', id: 's1' })
  assert.deepEqual(cancelled, ['s5'])
  assert.equal(remaining(sessions[0], cancelled), 3)
  assert.deepEqual(book(cancelled, 's1'), ['s5', 's1'])
  assert.equal(demoReducer(both, { type: 'exit' }), null)
})

test('only the three specified trial appointments are full', () => {
  const blocked = []
  for (const club of Object.keys(clubs))
    for (const { day } of trialDays)
      for (const t of times) if (!available(club, day, t)) blocked.push([club, day, t])
  assert.deepEqual(blocked, [
    ['shoreditch', 9, '17:00'],
    ['canary-wharf', 10, '12:15'],
    ['canary-wharf', 10, '17:00'],
  ])
  assert.equal(available('shoreditch', 8, '18:15'), false)
})

test('accept only sample details', () => {
  assert.deepEqual(validate(sample), {})
  assert.deepEqual(Object.keys(validate({ first: '', email: 'sam@' })), ['first', 'email'])
  assert.ok(validate({ ...sample, email: 'other@example.test' }).email)
})

test('repeated booking, cancellation and re-entry never change fixture capacity', () => {
  const s = sessions.find((item) => item.id === 's1')
  let state = []
  for (let i = 0; i < 10; i++) {
    for (const type of ['book', 'book', 'enter']) {
      state = demoReducer(state, { type, id: s.id })
      assert.deepEqual(state, ['s1'])
      assert.equal(remaining(s, state), 2)
    }
    for (let j = 0; j < 2; j++) {
      state = demoReducer(state, { type: 'cancel', id: s.id })
      assert.equal(remaining(s, state), 3)
    }
  }
})

test('changing club can invalidate a time and leave only another date', () => {
  assert.equal(available('clapham', 10, '12:15'), true)
  assert.equal(times.some((time) => available('canary-wharf', 10, time)), false)
  assert.equal(available('canary-wharf', 11, '12:15'), true)
  assert.equal(available('unknown', 11, '12:15'), false)
})
