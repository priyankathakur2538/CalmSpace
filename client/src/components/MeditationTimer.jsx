import React, { useState, useEffect } from 'react'

export default function MeditationTimer() {
  const [seconds, setSeconds] = useState(60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    let id;
    if (running && seconds > 0) {
      id = setInterval(() => setSeconds((s) => s - 1), 1000)
    }
    if (seconds === 0) setRunning(false)
    return () => clearInterval(id)
  }, [running, seconds])

  return (
    <div className="space-y-2">
      <div className="text-4xl font-mono">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</div>
      <div className="flex space-x-2">
        <button className="px-3 py-1 border rounded" onClick={() => { setRunning(true) }}>Start</button>
        <button className="px-3 py-1 border rounded" onClick={() => setRunning(false)}>Pause</button>
        <button className="px-3 py-1 border rounded" onClick={() => { setSeconds(60); setRunning(false) }}>Reset</button>
      </div>
    </div>
  )
}
