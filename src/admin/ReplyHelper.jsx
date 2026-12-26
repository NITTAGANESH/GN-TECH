import { useState } from 'react'
import { draftReply } from './replyDraft'

const EMPTY = { name: '', rating: '5', text: '' }

export default function ReplyHelper({ mapsUrl }) {
  const [input, setInput] = useState(EMPTY)
  const [version, setVersion] = useState(0)
  const [reply, setReply] = useState('')
  const [copied, setCopied] = useState(false)

  function generate(v) {
    setVersion(v)
    setReply(draftReply({ ...input, rating: parseInt(input.rating, 10) }, v))
    setCopied(false)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(reply)
      // Ready for the next review: clear the inputs and close the reply box.
      setInput(EMPTY)
      setReply('')
      setVersion(0)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <form className="billing-form" onSubmit={(e) => { e.preventDefault(); generate(0) }}>
      <h3>Reply to a Google Review</h3>
      <div className="billing-form-row">
        <div className="form-row">
          <label>Customer name</label>
          <input type="text" value={input.name} onChange={(e) => setInput({ ...input, name: e.target.value })} />
        </div>
        <div className="form-row">
          <label>Stars they gave</label>
          <select value={input.rating} onChange={(e) => setInput({ ...input, rating: e.target.value })}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
          </select>
        </div>
      </div>
      <div className="form-row">
        <label>Their review (paste it here)</label>
        <textarea rows={3} value={input.text} onChange={(e) => setInput({ ...input, text: e.target.value })} />
      </div>
      <button type="submit" className="btn-primary">Write a reply</button>

      {copied && !reply && (
        <p style={{ color: '#1b8a3c', fontSize: '.85rem', marginTop: 10 }}>
          Reply copied ✓ Paste it under the review.{' '}
          {mapsUrl && <a href={mapsUrl} target="_blank" rel="noopener">Open Google reviews →</a>}
        </p>
      )}

      {reply && (
        <>
          <div className="form-row" style={{ marginTop: 14 }}>
            <label>Reply (edit before posting)</label>
            <textarea rows={6} value={reply} onChange={(e) => { setReply(e.target.value); setCopied(false) }} />
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" className="btn-primary" onClick={copy}>Copy reply</button>
            <button type="button" className="admin-delete-btn" onClick={() => generate(version + 1)}>Another version</button>
            {mapsUrl && <a href={mapsUrl} target="_blank" rel="noopener">Open Google reviews →</a>}
          </div>
        </>
      )}
    </form>
  )
}
