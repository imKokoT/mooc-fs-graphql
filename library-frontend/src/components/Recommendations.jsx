import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS, ME } from '../services/queries'


const Recommendations = (props) => {
  const me = useQuery(ME, {
    skip: !props.show
  })

  const booksQuery = useQuery(ALL_BOOKS, {
    skip: !props.show && me.loading,
    variables: {genre: me.data?.me?.favoriteGenre}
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
      <h2>Recommendations</h2>

      <p>books in your favorite genre <b>{me.data?.me?.favoriteGenre}</b></p>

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

              {/* ok no genres column... */}
              {/* <td>{a.genres.join(', ')}</td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Recommendations
