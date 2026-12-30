'use client'
import { createContext, useContext } from 'react'
import type { SnowUIContextValue } from './SnowUIProvider'
export const SnowUIContext = createContext<SnowUIContextValue | undefined>(
  undefined,
)
export const useOptionalSnowUI = () => useContext(SnowUIContext)
