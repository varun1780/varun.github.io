import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { toBase64, uid } from '../utils/helpers'

const blankForm = { title: '', category: 'Personal', description: '' }
const galleryCategories = ['Portrait', 'Fashion', 'Travel', 'Nature', 'Personal']

export default function UploadGalleryPanel({ onSave }) {
  const inputRef = useRef(null)
  const [drafts, setDrafts] = useState([])
  const [progress, setProgress] = useState(0)

  const allDraftsValid = useMemo(
    () => drafts.length > 0 && drafts.every((d) => d.title.trim() && d.description.trim() && d.category),
    [drafts],
  )

  const handleFiles = async (files) => {
    if (!files || !files.length) return

    const mapped = await Promise.all(
      Array.from(files).map(async (file) => ({
        id: uid(),
        url: await toBase64(file),
        ...blankForm,
      })),
    )

    setDrafts((prev) => [...prev, ...mapped])
  }

  const handleSubmit = async () => {
    if (!allDraftsValid) return

    setProgress(12)
    const interval = setInterval(() => {
      setProgress((p) => (p >= 92 ? p : p + 8))
    }, 70)

    setTimeout(() => {
      clearInterval(interval)
      setProgress(100)
      onSave(drafts)

      setTimeout(() => {
        setDrafts([])
        setProgress(0)
      }, 400)
    }, 1000)
  }

  return (
    <section id="uploads" className="section-shell grid gap-6 lg:grid-cols-2">
      <div className="glass rounded-3xl p-6 md:p-8">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Gallery Upload</p>
        <button
          type="button"
          className="mb-4 w-full rounded-2xl border border-dashed border-white/25 px-4 py-12 text-sm text-smoke hover:border-accent"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            handleFiles(e.dataTransfer.files)
          }}
        >
          Drag & drop images or click to upload
        </button>
        <input
          type="file"
          ref={inputRef}
          hidden
          multiple
          accept="image/*"
          onChange={(e) => handleFiles(e.target.files)}
          aria-label="Upload gallery photos"
        />

        {progress > 0 && (
          <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full bg-accent" animate={{ width: `${progress}%` }} />
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-full bg-platinum px-5 py-2 text-sm font-semibold text-black disabled:opacity-50"
          disabled={!allDraftsValid}
        >
          Save to Gallery
        </button>
        {!allDraftsValid && drafts.length > 0 && (
          <p className="mt-2 text-xs text-smoke">Please add title and description for each image before saving.</p>
        )}
      </div>

      <div className="max-h-[520px] space-y-3 overflow-auto pr-1">
        {drafts.map((draft, idx) => (
          <div key={draft.id} className="glass rounded-2xl p-4">
            <img src={draft.url} alt="Upload preview" className="mb-3 h-32 w-full rounded-xl object-cover" />
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-[0.2em] text-smoke">
                Title
                <input
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm"
                  placeholder="Photo title"
                  value={draft.title}
                  onChange={(e) => {
                    const val = e.target.value
                    setDrafts((prev) => prev.map((item, i) => (i === idx ? { ...item, title: val } : item)))
                  }}
                />
              </label>

              <label className="block text-xs uppercase tracking-[0.2em] text-smoke">
                Category
                <select
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm"
                  value={draft.category}
                  onChange={(e) => {
                    const val = e.target.value
                    setDrafts((prev) => prev.map((item, i) => (i === idx ? { ...item, category: val } : item)))
                  }}
                >
                  {galleryCategories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </label>

              <label className="block text-xs uppercase tracking-[0.2em] text-smoke">
                Description
                <textarea
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm"
                  placeholder="Short cinematic description"
                  rows="2"
                  value={draft.description}
                  onChange={(e) => {
                    const val = e.target.value
                    setDrafts((prev) => prev.map((item, i) => (i === idx ? { ...item, description: val } : item)))
                  }}
                />
              </label>

              <button
                type="button"
                className="text-xs uppercase tracking-[0.2em] text-red-300"
                onClick={() => setDrafts((prev) => prev.filter((_, i) => i !== idx))}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
