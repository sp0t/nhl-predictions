const { default: fetch, Request } = require('node-fetch')

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT

const QUERY_GET_GAME = /* GraphQL */ `
query GET_GAME($id: ID!) {
  getGame(id: $id) {
    id
    nhlID
    teams {
      items {
        team {
          id
          nhlID
          abbrev
        }
      }
    }
    players {
      items {
        id
      }
    }
    awayTeamID
    homeTeamID
    season {
      nhlID
    }
    importState
  }
}
`

const get = async (id) => {
  const variables = { id }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: QUERY_GET_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  const apiResponse = await fetch(request)
  const body = await apiResponse.json()

  if (body.errors) {
    console.error('Failed to get game with ID ' + id, {
      errors: body.errors,
      body: JSON.stringify(body, null, 2),
      variables,
    })
    throw body.errors
  }

  return body.data.getGame
}

const MUTATION_UPDATE_IMPORT_STATE = /* GraphQL */ `
mutation UPDATE_IMPORT_STATE($id: ID!, $importState: ImportState!) {
    updateGame(input: {id: $id, importState: $importState}) {
        id
    }
}
`

const updateImportState = async (id, importState) => {
  const variables = { id, importState }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_UPDATE_IMPORT_STATE, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  const response = await fetch(request)
  const body = await response.json()
  if (body.errors) {
    console.error('Error while setting game finished import', { errors: body.errors, variables })
    throw body.errors
  }
  return body.data.updateGame
}

const MUTATION_DELETE_GAME = /* GraphQL */ `
  mutation DeleteGame($id: ID = "") {
    deleteGame(input: {id: $id}) {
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
    body: JSON.stringify({ query: MUTATION_DELETE_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    console.error('Error while deleting game', { errors: body.errors, variables: JSON.stringify(variables, null, 2) })
    throw body.errors
  }
}

module.exports = {
  get,
  updateImportState,
  remove,
}