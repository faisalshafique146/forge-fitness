export const clubs = {
  shoreditch: {
    name: 'Shoreditch',
    focus: 'Small-group lifting',
    coach: 'Maya Ellis',
    weekdays: '06:00–22:00',
  },
  clapham: {
    name: 'Clapham',
    focus: 'Strength and mobility',
    coach: 'Leon Grant',
    weekdays: '06:00–22:00',
  },
  'canary-wharf': {
    name: 'Canary Wharf',
    focus: 'Express conditioning',
    coach: 'Noor Shah',
    weekdays: '05:30–22:30',
  },
}
export const weekends = '08:00–18:00'
export const member = { name: 'Sam Patel', club: 'shoreditch', plan: 'Club' }
export const week = 'Sample week · 8–14 March 2027'
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
  (name, i) => ({
    name,
    day: i + 8,
    short: name.slice(0, 3) + ' ' + (i + 8) + ' Mar',
    date: '2027-03-' + String(i + 8).padStart(2, '0'),
  }),
)

export const types = {
  foundations: [
    'Strength Foundations',
    'Beginner',
    45,
    'A coached introduction to squat and hinge movements.',
  ],
  barbell: ['Barbell Club', 'Intermediate', 60, 'Guided practice for experienced lifters.'],
  mobility: ['Mobility', 'All levels', 45, 'Work on controlled range of movement.'],
  express: [
    'Express Conditioning',
    'All levels',
    30,
    'Short rounds of conditioning with rest in between.',
  ],
}

function session(id, day, time, type, club, places) {
  const [title, level, minutes, description] = types[type]
  return {
    id,
    day,
    date: days[day - 8].date,
    time,
    type,
    club,
    places,
    title,
    level,
    minutes,
    description,
  }
}

export const sessions = [
  session('s1', 8, '18:15', 'foundations', 'shoreditch', 3),
  session('s2', 8, '19:15', 'barbell', 'shoreditch', 0),
  session('s3', 8, '18:30', 'mobility', 'clapham', 6),
  session('s4', 9, '07:30', 'express', 'canary-wharf', 4),
  session('s5', 9, '18:45', 'barbell', 'shoreditch', 2),
  session('s6', 10, '18:15', 'foundations', 'shoreditch', 5),
  session('s7', 10, '19:00', 'mobility', 'clapham', 1),
  session('s8', 11, '17:45', 'express', 'canary-wharf', 8),
].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time))

export const sampleSessions = sessions.filter((s) => ['s1', 's3', 's8'].includes(s.id))
export const nextClass = (club) => sessions.find((s) => s.club === club)

export function filterSessions({ day, club, type, level }) {
  return sessions.filter(
    (s) =>
      s.day === day &&
      (!club || s.club === club) &&
      (!type || s.type === type) &&
      (!level || s.level === level),
  )
}

export function remaining(s, bookings) {
  return Math.max(0, s.places - Number(bookings.includes(s.id)))
}

export function bookingStatus(s, bookings) {
  if (!remaining(s, bookings)) return 'full'
  if (s.club !== member.club) return 'restricted'
  return bookings.includes(s.id) ? 'booked' : 'eligible'
}

// null is public mode. A signed-in demo starts with no reservations.
export function demoReducer(state, { type, id }) {
  if (type === 'exit') return null
  if (type === 'enter') return state ?? []
  const s = sessions.find((item) => item.id === id)
  if (!s || !state) return state
  if (type === 'book' && bookingStatus(s, state) === 'eligible') return [...state, id]
  if (type === 'cancel') return state.filter((key) => key !== id)
  return state
}

export const trialDays = days.slice(1, 4)
export const times = ['12:15', '17:00']
export function available(club, day, time) {
  return (
    Object.hasOwn(clubs, club) &&
    trialDays.some((d) => d.day === day) &&
    times.includes(time) &&
    !(club === 'shoreditch' && day === 9 && time === '17:00') &&
    !(club === 'canary-wharf' && day === 10)
  )
}

export const sample = { first: 'Sam', email: 'sam@example.test' }
export function validate(details) {
  const errors = {}
  if (details.first !== sample.first) errors.first = 'Enter the sample first name, Sam.'
  if (details.email !== sample.email) errors.email = 'Use sam@example.test for this demo.'
  return errors
}

export const memberships = [
  { name: 'Core', monthly: 59, benefits: 'Gym floor only at one club' },
  { name: 'Club', monthly: 79, benefits: 'Gym floor and all group classes at one club' },
  { name: 'All Access', monthly: 99, benefits: 'Gym floor and all group classes at every club' },
]
