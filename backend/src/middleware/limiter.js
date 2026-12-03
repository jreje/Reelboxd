import { performance } from 'node:perf_hooks'
import { setTimeout as delay } from 'node:timers/promises'

const MAX_REQUESTS = 39
const WINDOW_MS = 1000
const requestStarts = []
let nextSlot = Promise.resolve()

async function waitForSlot() {
  if (requestStarts.length < MAX_REQUESTS) return

  const availableAt = requestStarts[0] + WINDOW_MS
  while (performance.now() < availableAt) {
    await delay(Math.ceil(availableAt - performance.now()))
  }
  requestStarts.shift()
}

export function scheduleTmdbRequest(startRequest) {
  const slot = nextSlot.then(waitForSlot)
  nextSlot = slot

  // Start this request before the next slot is checked, without waiting for its response.
  return slot.then(() => {
    requestStarts.push(performance.now())
    return startRequest()
  })
}
