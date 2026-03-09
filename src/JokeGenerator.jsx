import { useState, useEffect } from "react"
import "./joke.css"

function JokeGenerator() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function getJoke() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode")
      if (!response.ok) throw new Error("Network response was not ok")
      const jokeData = await response.json()
      setData(jokeData)
    } catch {
      setError("Couldn't load a joke. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getJoke()
  }, [])

  return (
    <div className="container">
      <h2>Joke Generator 😂</h2>

      {loading && <p className="status loading">Fetching a joke...</p>}

      {error && <p className="status error">{error}</p>}

      {!loading && !error && data && (
        data.type === "single" ? (
          <>
            <p className="category">{data.category}</p>
            <p className="joke">{data.joke}</p>
          </>
        ) : (
          <>
            <p className="category">{data.category}</p>
            <p className="setup"><strong>Q:</strong> {data.setup}</p>
            <p className="delivery"><strong>A:</strong> {data.delivery}</p>
          </>
        )
      )}

      <button onClick={getJoke} disabled={loading}>
        {loading ? "Loading..." : "Get Another Joke"}
      </button>
    </div>
  )
}

export default JokeGenerator