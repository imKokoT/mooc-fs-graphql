import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS } from '../services/queries'
import { useState } from 'react'


const Books = (props) => {
  const [genreFilter, setGenreFilter] = useState('all genres')

  const booksQuery = useQuery(ALL_BOOKS, {
    skip: !props.show,
    variables: {genre: genreFilter !== 'all genres' ? genreFilter : null}
  })

  if (!props.show) {
    return null
  }
  
  if (booksQuery.loading) {
    return 'fetching data...'
  }

  const books = booksQuery.data.allBooks

  return (
    <div>
      <h2>books</h2>

      {/* sorting tab */}
      <div>
        <span>current filter: <b>{genreFilter}</b></span>
        <div>
          <button onClick={() => setGenreFilter('all genres')}>all genres</button>
          <button onClick={() => setGenreFilter('agile')}>agile</button>
          <button onClick={() => setGenreFilter('crime')}>crime</button>
          <button onClick={() => setGenreFilter('classic')}>classic</button>
          <button onClick={() => setGenreFilter('design')}>design</button>
          <button onClick={() => setGenreFilter('patterns')}>patterns</button>
          <button onClick={() => setGenreFilter('refactoring')}>refactoring</button>
        </div>
      </div>

      {/* books view */}
      <table>
        <tbody>
          <tr>
            <th>title</th>
            <th>author</th>
            <th>published</th>
            <th>genre</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
              <td>{a.genres.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Books
