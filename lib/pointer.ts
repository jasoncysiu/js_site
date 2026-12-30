"use client"

import { type MouseEvent, useCallback, useEffect, useRef, useSyncExternalStore } from "react"

/** Did a mouse make this click? Taps and the keyboard return false. */
export const byMouse = (e: MouseEvent) => (e.nativeEvent as PointerEvent).pointerType === "mouse"

/** Follows a CSS media query. False on the server. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (changed: () => void) => {
      const media = matchMedia(query)
      media.addEventListener("change", changed)
      return () => media.removeEventListener("change", changed)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  )
}

/** Runs an action after a short rest, so passing over something does not open it. */
export function useHoverDelay(ms = 100) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const cancel = useCallback(() => clearTimeout(timer.current), [])
  const start = useCallback(
    (action: () => void) => {
      clearTimeout(timer.current)
      timer.current = setTimeout(action, ms)
    },
    [ms],
  )
  useEffect(() => cancel, [cancel])
  return { start, cancel }
}
