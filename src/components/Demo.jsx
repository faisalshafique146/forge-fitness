import { useReducer } from 'react'
import { Demo } from './useDemo.js'
import { demoReducer, remaining } from '../data/fitness.js'

export function DemoProvider({ children }) {
  const [state, dispatch] = useReducer(demoReducer, null)
  const bookings = state ?? []
  function places(s) {
    const count = remaining(s, bookings)
    return count ? count + (count === 1 ? ' place left' : ' places left') : 'Full'
  }
  return (
    <Demo.Provider value={{ active: state !== null, bookings, places, dispatch }}>
      {children}
    </Demo.Provider>
  )
}
