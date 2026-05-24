import { useState, useRef } from 'react'

// Kullanıcının kısa süre içinde formu defalarca göndermesini engeller.
// cooldownMs: iki gönderim arasındaki minimum süre (ms)
export function useRateLimit(cooldownMs = 30000) {
  const [blocked, setBlocked] = useState(false)
  const [remaining, setRemaining] = useState(0)
  const timer = useRef(null)

  function attempt() {
    if (blocked) return false

    setBlocked(true)
    let timeLeft = cooldownMs

    timer.current = setInterval(() => {
      timeLeft -= 1000
      setRemaining(Math.ceil(timeLeft / 1000))
      if (timeLeft <= 0) {
        clearInterval(timer.current)
        setBlocked(false)
        setRemaining(0)
      }
    }, 1000)

    return true
  }

  return { blocked, remaining, attempt }
}
