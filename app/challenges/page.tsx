'use client'

import React, { useState } from "react";

export default function Challenges() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    const formData = new FormData(e.currentTarget)
    const payload = {
      user: formData.get("userId") as string,
      engine: formData.get("engineId") as string,
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/listener/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
      if (response.ok) {
        setSuccess("Challenge created successfully")
      } else {
        setError("Failed to create challenge")
      }
    } catch (error) {
      setError("Failed to create challenge")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Create a new challenge</h1>
      <form onSubmit={handleSubmit}>
        <label>
          User ID:
          <input type="text" name="userId" />
        </label>
        <br />
        <label>
          Engine ID:
          <input type="text" name="engineId" />
        </label>
        <br />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Create"}
        </button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  )

}
