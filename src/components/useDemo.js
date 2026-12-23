import { createContext, useContext } from 'react'

export const Demo = createContext(null)

export function useDemo() {
  return useContext(Demo)
}
