import { gql } from "@apollo/client"

export const ALL_AUTHORS = gql`
  query {
    allAuthors {
      id
      name
      born
      bookCount
    }
  }
`

export const ALL_BOOKS = gql`
  query (
    $genre: String
  ) {
    allBooks (genre: $genre) {
      id
      title
      published
      author {
        id
        name
        born
        bookCount
      }
      genres
    }
  }
`

export const ME = gql`
  query {
    me {
      id,
      username,
      favoriteGenre
    }
  }
`

export const ADD_BOOK = gql`
  mutation (
    $title: String!
    $author: String!
    $published: Int!
    $genres: [String!]!
  ) {
    addBook(title: $title, author: $author, published: $published, genres: $genres){
      id
      title
      author {
        id
        name
        born
        bookCount
      }
      published
      genres
    }
  }
`

export const EDIT_AUTHOR = gql`
  mutation (
    $name: String!
    $setBornTo: Int
  ) {
    editAuthor (name: $name, setBornTo: $setBornTo) {
      id
      name
      born
      bookCount
    }
  }
`

export const LOGIN = gql`
  mutation (
    $username: String!
    $password: String!
  ) {
    login (username: $username, password: $password) {
      value
    }
  }
`
