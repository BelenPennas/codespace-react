import { useState, useMemo } from "react"

export default function GenreSelect({ options = [] }) {
  const [query, setQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("")
  const [showList, setShowList] = useState(false)

  const filteredOptions = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase()
    return options.filter((option) =>
      option.toLowerCase().includes(lowerQuery)
    )
  }, [options, query])

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault()
      const value = query.trim()
      if (value.length === 0) return
      setSelectedGenre(value)
      setShowList(false)
    }
  }

  const handleItemClick = (genre) => {
    setQuery(genre)
    setSelectedGenre(genre)
    setShowList(false)
  }

  return (
    <div style={{ maxWidth: 320, margin: "1rem auto", fontFamily: "sans-serif" }}>
      <label htmlFor="genre-search" style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
        Buscar género cinematográfico
      </label>
      <div style={{ position: "relative" }}>
        <input
          id="genre-search"
          type="text"
          value={query}
          placeholder="Escribe para filtrar opciones..."
          onChange={(event) => {
            setQuery(event.target.value)
            setShowList(true)
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowList(true)}
          onBlur={() => setTimeout(() => setShowList(false), 150)}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid #ccc",
            outline: "none",
            boxSizing: "border-box"
          }}
        />
        {showList && filteredOptions.length > 0 && (
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              position: "absolute",
              width: "100%",
              background: "white",
              border: "1px solid #ddd",
              borderRadius: 8,
              maxHeight: 180,
              overflowY: "auto",
              zIndex: 10,
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
            }}
          >
            {filteredOptions.map((option) => (
              <li
                key={option}
                onMouseDown={() => handleItemClick(option)}
                style={{
                  padding: "10px 12px",
                  cursor: "pointer",
                  borderBottom: "1px solid #f1f1f1"
                }}
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: 18, padding: 14, border: "1px solid #eee", borderRadius: 10, background: "#fafafa" }}>
        <p style={{ margin: 0, color: "#555" }}>
          Género buscado:
        </p>
        <strong style={{ display: "block", marginTop: 8, fontSize: 18 }}>
          {selectedGenre || "Ninguno seleccionado"}
        </strong>
      </div>
    </div>
  )
}
