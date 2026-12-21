import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:8000/api'
const MEMBER_ID = 1

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState('')

  const loadBooks = () => {
    setLoading(true)
    setError(null)
    fetch(`${API_URL}/books/`)
      .then((response) => response.json())
      .then((data) => setBooks(data.books))
      .catch(() => setError('Could not load books.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadBooks()
  }, [])

  const borrowBook = (bookId) => {
    fetch(`${API_URL}/borrow/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ member_id: MEMBER_ID, book_id: bookId }),
    })
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message || data.error)
        loadBooks()
      })
      .catch(() => setMessage('Could not borrow this book.'))
  }

  if (loading) return <p>Loading books...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="app">
      <h1>Ouidah Reads</h1>
      {message && <p className="message">{message}</p>}
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.id} className="book">
            <span className="title">{book.title}</span>
            <span className="author"> by {book.author}</span>
            <span className="status">{book.available ? 'Available' : 'On loan'}</span>
            {book.available && (
              <button type="button" onClick={() => borrowBook(book.id)}>
                Borrow
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
