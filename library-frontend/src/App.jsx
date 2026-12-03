import { useState } from 'react'
import { useApolloClient } from '@apollo/client/react'
import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import LoginForm from './components/LoginForm'
import Recommendations from './components/Recommendations'


const App = () => {
  const [token, setToken] = useState(localStorage.getItem('library-user-token'))
  const [notification, setNotification] = useState(null)

  const [page, setPage] = useState('authors')
  const client = useApolloClient()

  const onLogout = () => {
    setToken(null)
    localStorage.clear()
    client.resetStore()
  }

  return (
    <div>
      {notification &&
        <div>
          {notification}    
        </div>
      }

      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        {token && <button onClick={() => setPage('add')}>add book</button>}
        {token && <button onClick={() => setPage('recommendations')}>recommendations</button>}

        {!token && <button onClick={() => setPage('login')}>login</button>}
        {token && <button onClick={onLogout}>logout</button>}
      </div>

      <Authors show={page === 'authors'} setNotification={setNotification} token={token} />

      <Books show={page === 'books'} />

      <NewBook show={page === 'add'} setPage={setPage} setNotification={setNotification} />

      <Recommendations show={page === 'recommendations'} />

      <LoginForm show={page === 'login'} setToken={setToken} setPage={setPage} setNotification={setNotification} />
    </div>
  )
}

export default App
