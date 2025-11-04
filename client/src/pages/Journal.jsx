import React, { useState, useEffect } from 'react'
import apiClient from '../api/apiClient'

export default function Journal() {
  const [entries, setEntries] = useState([])
  const [content, setContent] = useState('')
  const [mood, setMood] = useState('neutral')

  useEffect(() => {
    fetchEntries()
  }, [])

  const fetchEntries = async () => {
    try {
      const res = await apiClient.get('/journal')
      setEntries(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const save = async () => {
    try {
      await apiClient.post('/journal', { content, mood })
      setContent('')
      fetchEntries()
    } catch (err) { console.error(err) }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg p-4 bg-white shadow">
        <h2 className="font-semibold">New Entry</h2>
        <select value={mood} onChange={e => setMood(e.target.value)} className="mt-2">
          <option value="happy">Happy</option>
          <option value="neutral">Neutral</option>
          <option value="sad">Sad</option>
        </select>
        <textarea value={content} onChange={e => setContent(e.target.value)} className="w-full mt-2 border rounded p-2" rows={4} />
        <div className="mt-2">
          <button onClick={save} className="px-3 py-1 border rounded">Save</button>
        </div>
      </div>

      <div className="space-y-2">
        {entries.map(entry => (
          <div key={entry._id} className="p-4 bg-white rounded shadow">
            <div className="text-sm text-slate-500">{new Date(entry.createdAt).toLocaleString()}</div>
            <div className="mt-1">Mood: {entry.mood}</div>
            <div className="mt-2">{entry.content}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
