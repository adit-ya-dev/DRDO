"use client"

import React, { useState } from "react"

export default function UploadWidget() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<string>("")
  const [debug, setDebug] = useState<string>("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null)
    setStatus("")
    setDebug("")
  }

  const handleUpload = async () => {
    if (!file) {
      setStatus("Select a file first.")
      return
    }

    setStatus("Uploading...")
    setDebug("")

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/pdf/upload", {
        method: "POST",
        body: formData,
        // do NOT set Content-Type header for FormData
      })

      // Always read raw text first — prevents JSON.parse errors on HTML/error pages
      const text = await res.text()
      const contentType = (res.headers.get("content-type") || "").toLowerCase()

      // Show raw response for debugging
      setDebug(`HTTP ${res.status}\ncontent-type: ${contentType}\n\nRAW RESPONSE:\n${text}`)

      if (!res.ok) {
        setStatus(`Upload failed: ${res.status} ${res.statusText}`)
        return
      }

      if (contentType.includes("application/json")) {
        // Safe to parse
        const json = JSON.parse(text)
        setStatus(json?.ok ? `Success — indexed: ${json.indexed}` : `Failed: ${json?.error ?? "unknown"}`)
        setDebug((d) => d + "\n\nPARSED JSON:\n" + JSON.stringify(json, null, 2))
      } else {
        // Non-JSON (e.g. HTML) — surface it
        setStatus("Upload returned non-JSON response — see debug output.")
      }
    } catch (err: any) {
      console.error("Upload error:", err)
      setStatus("Upload error: " + (err?.message ?? String(err)))
    }
  }

  return (
    <div className="max-w-2xl p-4 border rounded">
      <h3 className="font-semibold mb-2">Upload PDF (Supabase storage + Postgres embeddings)</h3>

      <input type="file" accept="application/pdf" onChange={handleFileChange} />

      <div className="mt-3 flex gap-2">
        <button
          onClick={handleUpload}
          className="px-3 py-1 rounded bg-blue-600 text-white disabled:opacity-60"
          disabled={!file}
        >
          Upload
        </button>

        <button
          onClick={() => {
            setFile(null)
            setStatus("")
            setDebug("")
            ;(document.querySelector('input[type="file"]') as HTMLInputElement | null)?.value && ((document.querySelector('input[type="file"]') as HTMLInputElement).value = "")
          }}
          className="px-3 py-1 rounded border"
        >
          Reset
        </button>
      </div>

      <div className="mt-3">
        <div><strong>Status:</strong> {status}</div>
        {debug && (
          <pre className="mt-2 p-2 bg-gray-50 rounded text-sm overflow-auto whitespace-pre-wrap">
            {debug}
          </pre>
        )}
      </div>
    </div>
  )
}
