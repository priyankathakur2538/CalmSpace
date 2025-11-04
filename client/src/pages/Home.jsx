import React from 'react'
import MeditationTimer from '../components/MeditationTimer'

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg p-6 bg-white shadow">
        <h1 className="text-3xl font-bold">Welcome to CalmSpace</h1>
        <p className="mt-2 text-slate-600">A gentle place for self-reflection, practice, and community.</p>
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="rounded-lg p-6 bg-white shadow">
          <h2 className="text-xl font-semibold">Today’s check-in</h2>
          <p className="text-slate-600 mt-2">Quick mood check and micro-practice recommendations.</p>
        </div>
        <div className="rounded-lg p-6 bg-white shadow">
          <h2 className="text-xl font-semibold">Take a moment — breathe</h2>
          <MeditationTimer />
        </div>
      </section>
    </div>
  )
}
