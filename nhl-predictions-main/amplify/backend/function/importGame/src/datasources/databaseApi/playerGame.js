const { default: fetch, Request } = require('node-fetch')

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT

const MUTATION_INSERT_PLAYER_GAME = /* GraphQL */ `
  mutation CREATE_PLAYER_GAME($input: CreatePlayerGameInput!) {
    createPlayerGame(input: $input) {
        id
    }
  }
`

const insert = async (playerID, gameID, teamSide, stats) => {
  const variables = {
    input: {
      playerID,
      gameID,
      teamSide,
      stats,
    }
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_INSERT_PLAYER_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    console.error('Error while inserting playerGame', { errors: body.errors, variables: JSON.stringify(variables, null, 2) })
    throw body.errors
  }
  return body.data.createPlayerGame
}

const MUTATION_DELETE_PLAYER_GAME = /* GraphQL */ `
  mutation DeletePlayerGame($id: ID = "") {
    deletePlayerGame(input: {id: $id}) {
      id
    }
  }
`

const remove = async (id) => {
  const variables = {
    id,
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_DELETE_PLAYER_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    console.error('Error while deleting playerGame', { errors: body.errors, variables: JSON.stringify(variables, null, 2) })
    throw body.errors
  }
}

module.exports = { insert, remove }