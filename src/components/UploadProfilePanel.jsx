import { useEffect, useRef, useState } from 'react'
import { toBase64 } from '../utils/helpers'

export default function UploadProfilePanel({ profileImage, onChange }) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(profileImage)

  useEffect(() => {
    setPreview(profileImage)
  }, [profileImage])

  const onFile = async (file) => {
    if (!file) return

    const base64 = await toBase64(file)
    setPreview(base64)
    onChange(base64)
  }

  return (
    <section className="section-shell pt-0" id="upload-profile">
      <div className="glass flex flex-col items-center gap-5 rounded-3xl p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">Profile Photo Upload</p>
        <img src={preview} alt="Profile preview" className="h-36 w-36 rounded-full border border-white/20 object-cover" />
        <button
          type="button"
          className="rounded-full border border-white/25 px-5 py-2 text-sm"
          onClick={() => inputRef.current?.click()}
        >
          Upload Profile Photo
        </button>
        <input
          type="file"
          accept="image/*"
          hidden
          ref={inputRef}
          onChange={(e) => onFile(e.target.files?.[0])}
          aria-label="Upload profile photo"
        />
      </div>
    </section>
  )
}
