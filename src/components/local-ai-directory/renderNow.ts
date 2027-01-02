'use client'

import { createContext, useContext } from 'react'

/**
 * The time that date-based badges and lists are computed for. The page is built once and hydrated days later,
 * so the first render must use the build time (or React reports a hydration mismatch); DirectoryClient moves
 * it to the visitor's time right after mount.
 */
export const RenderNow = createContext<number | undefined>(undefined)

export const useRenderNow = () => useContext(RenderNow)
