const { default: fetch, Request } = require('node-fetch')

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT

const QUERY_LIST_TEAMS = /* GraphQL */ `
  query LIST_TEAMS {
    listTeams {
      items {
        id
        nhlID
        abbrev
        fullName
      }
    }
  }
`

const MUTATION_INSERT_TEAM = /* GraphQL */ `
  mutation CREATE_TEAM($input: CreateTeamInput!) {
    createTeam(input: $input) {
      id
    }
  }
`

const MUTATION_UPDATE_TEAM = /* GraphQL */ `
  mutation UPDATE_TEAM($input: UpdateTeamInput!) {
    updateTeam(input: $input) {
      id
    }
  }
`

const listTeams = async () => {
  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: QUERY_LIST_TEAMS })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  statusCode = 200
  body = null
  apiResponse = null

  apiResponse = await fetch(request)
  body = await apiResponse.json()
  if (body.errors) statusCode = 400

  if (body.errors) {
    console.error('Failed to list teams', {
      statusCode,
      body: JSON.stringify(body)
    })
    return
  }
  return body.data.listTeams.items
}

const getTeam = async (teamId) => {
  const variables = {
    id: teamId,
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: QUERY_GET_TEAM, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  statusCode = 200
  body = null
  apiResponse = null

  apiResponse = await fetch(request)
  body = await apiResponse.json()
  if (body.errors) statusCode = 400

  if (body.errors) {
    console.error('Failed to get team', {
      statusCode,
      body: JSON.stringify(body)
    })
    return
  }
  return body.data.getTeam
}

const insertTeam = async (apiTeam) => {
  const variables = {
    input: {
      nhlID: apiTeam.id,
      abbrev: apiTeam.rawTricode,
      fullName: apiTeam.fullName,
    }
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_INSERT_TEAM, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    statusCode = 400
    console.error('Error while inserting team', { errors: body.errors })
  }
}

const updateTeam = async (id, apiTeam) => {
  const variables = {
    input: {
      id,
      nhlID: apiTeam.id,
      abbrev: apiTeam.rawTricode,
      fullName: apiTeam.fullName,
    }
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_UPDATE_TEAM, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    statusCode = 400
    console.error('Error while inserting team', { errors: body.errors })
  }
}

module.exports = { listTeams, getTeam, insertTeam, updateTeam }