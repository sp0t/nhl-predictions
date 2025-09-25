const { default: fetch, Request } = require('node-fetch')

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT

const QUERY_LIST_SEASONS = /* GraphQL */ `
query LIST_SEASONS {
  listSeasons(limit: 200) {
    items {
      id
      nhlID
    }
  }
}
`

const MUTATION_INSERT_SEASON = /* GraphQL */ `
mutation CREATE_SEASON($input: CreateSeasonInput!) {
  createSeason(input: $input) {
    id
  }
}
`

const QUERY_GET_SEASON = /* GraphQL */ `
  query GET_SEASON($id: ID!) {
    getSeason(id: $id) {
      id
      nhlID
    }
  }
`

const listSeasons = async () => {
  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: QUERY_LIST_SEASONS })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  statusCode = 200
  body = null
  apiResponse = null

  apiResponse = await fetch(request)
  body = await apiResponse.json()
  if (body.errors) statusCode = 400

  if (body.errors) {
    console.error('Failed to list seasons', {
      statusCode,
      body: JSON.stringify(body)
    })
    return
  }
  return body.data.listSeasons.items
}

const insertSeason = async (nhlID) => {
  const variables = {
    input: {
      nhlID,
    }
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_INSERT_SEASON, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    statusCode = 400
    console.error('Error while inserting season', { errors: body.errors })
  }
}

const getSeason = async (id) => {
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
    body: JSON.stringify({ query: QUERY_GET_SEASON, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  statusCode = 200
  body = null
  apiResponse = null

  apiResponse = await fetch(request)
  body = await apiResponse.json()
  if (body.errors) statusCode = 400

  if (body.errors) {
    console.error('Failed to get season', {
      statusCode,
      body: JSON.stringify(body)
    })
    return
  }
  return body.data.getSeason
}

module.exports = { listSeasons, getSeason, insertSeason }
