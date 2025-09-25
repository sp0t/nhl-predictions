const { default: fetch, Request } = require('node-fetch')

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT

const QUERY_GET_GAMES_BY_TEAM_ID = /* GraphQL */ `
query TEAM_GAMES_BY_TEAM_ID($teamId: ID!, $nextToken: String) {
  teamGamesByTeamId(teamId: $teamId, nextToken: $nextToken) {
    nextToken
    items {
      game {
        id
        nhlID
        importState
        season {
          id
        }
      }
    }
  }
}
`

const QUERY_GET_GAME = /* GraphQL */ `
  query GET_GAME($id: ID!) {
    getGame(id: $id) {
      id
      nhlID
      startTime
      state
      awayScore
      homeScore
    }
  }
`

const MUTATION_CREATE_GAME = /* GraphQL */ `
  mutation CREATE_GAME($input: CreateGameInput!) {
    createGame(input: $input) {
        id
    }
  }
`

const MUTATION_UPDATE_GAME = /* GraphQL */ `
  mutation UPDATE_GAME($input: UpdateGameInput!) {
    updateGame(input: $input) {
        id
    }
  }
`

const MUTATION_CREATE_TEAM_GAME = /* GraphQL */ `
  mutation CREATE_TEAM_GAME($gameId: ID!, $teamId: ID!) {
    createTeamGame(input: {gameId: $gameId, teamId: $teamId}) {
      id
    }
  }
`

const MUTATION_DELETE_GAME = /* GraphQL */ `
  mutation DELETE_GAME($id: ID!) {
    deleteGame(input: {id: $id}) {
      id
    }
  }
`

const MUTATION_DELETE_TEAM_GAME = /* GraphQL */ `
  mutation DELETE_TEAM_GAME($id: ID!) {
    deleteTeamGame(input: {id: $id}) {
      id
    }
  }
`

const QUERY_LIST_UNIMPORTED_GAMES = /* GraphQL */ `
  query LIST_UNIMPORTED_GAMES($nextToken: String) {
    listGames(filter: {finishedImport: {ne: true}}, nextToken: $nextToken) {
      items {
        id
      }
      nextToken
    }
  }
`

const MUTATION_SET_GAME_FINISHED_IMPORT = /* GraphQL */ `
mutation SET_GAME_FINISHED_IMPORT($id: ID!) {
    updateGame(input: {id: $id, finishedImport: true}) {
        id
    }
}
`

const QUERY_GET_TEAM_GAME_IMPORT_STATUSES = /* GraphQL */ `
query GET_TEAM_GAME_IMPORT_STATUSES($teamId: ID!, $nextToken: String) {
  teamGamesByTeamId(teamId: $teamId, nextToken: $nextToken) {
    items {
      game {
        id
        importState
        season {
          id
        }
      }
    }
    nextToken
  }
}
`

const findGamesForTeamSeason = async (teamId, seasonId) => {
  const variables = { teamId }

  const getBody = () => JSON.stringify({ query: QUERY_GET_GAMES_BY_TEAM_ID, variables })

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: getBody()
  }

  let games = []

  while (variables.nextToken !== null) {
    const request = new Request(GRAPHQL_ENDPOINT, options)

    statusCode = 200
    body = null
    apiResponse = null

    apiResponse = await fetch(request)
    body = await apiResponse.json()

    if (body.errors) {
      console.error('Failed to find games for team season', {
        errors: body.errors,
        body: JSON.stringify(body, null, 2),
        variables,
      })
      throw body.errors
    }
    games = [...games, ...body.data.teamGamesByTeamId.items]
    variables.nextToken = body.data.teamGamesByTeamId.nextToken
    options.body = getBody()
  }

  return games
    .map(({ game }) => game)
    .filter(({ season: { id: gameSeasonId } }) => gameSeasonId === seasonId)
}

const getGame = async (gameId) => {
  const variables = { id: gameId }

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
    console.error('Failed to get game', {
      errors: body.errors,
      body: JSON.stringify(body, null, 2),
      variables,
    })
    throw body.errors
  }
  return body.data.getGame
}

const updateGame = async (id, gameCenterData) => {
  const {
    gameState: state,
    startTimeUTC: startTime,
    awayTeam: {
      score: awayScore,
    },
    homeTeam: {
      score: homeScore,
    }
  } = gameCenterData

  const variables = {
    input: {
      id,
      state,
      startTime,
      awayScore,
      homeScore,
    }
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_UPDATE_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  const response = await fetch(request)
  const body = await response.json()
  if (body.errors) {
    console.error('Error while updating game', { errors: body.errors, variables })
    throw body.errors
  }
}

const insertGame = async (apiGame, databaseSeasonId, databaseTeams) => {
  const awayDatabaseTeam = databaseTeams.find(databaseTeam => databaseTeam.nhlID === apiGame.awayTeam.id)
  const homeDatabaseTeam = databaseTeams.find(databaseTeam => databaseTeam.nhlID === apiGame.homeTeam.id)

  if (!awayDatabaseTeam) {
    throw `Couldn't find away team ${JSON.stringify(apiGame.awayTeam)}`
  }
  if (!homeDatabaseTeam) {
    throw `Couldn't find home team ${JSON.stringify(apiGame.homeTeam)}`
  }

  const variables = {
    input: {
      nhlID: apiGame.id,
      seasonGamesId: databaseSeasonId,
      startTime: apiGame.startTimeUTC,
      state: apiGame.gameState,
      awayScore: apiGame.awayTeam.score,
      homeScore: apiGame.homeTeam.score,
      awayTeamID: awayDatabaseTeam.id,
      homeTeamID: homeDatabaseTeam.id,
      importState: 'NEW',
    }
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_CREATE_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  const response = await fetch(request)
  const body = await response.json()
  if (body.errors) {
    console.error('Error while inserting game', { errors: body.errors, variables })
    throw body.errors
  }

  const game = body.data.createGame
  const { id: gameId } = game
  game.teamGameIds = []

  await Promise.all([homeDatabaseTeam.id, awayDatabaseTeam.id].map(async (teamId) => {
    const teamVariables = {
      gameId,
      teamId,
    }
    const teamOptions = {
      ...options,
      body: JSON.stringify({ query: MUTATION_CREATE_TEAM_GAME, variables: teamVariables })
    }

    const teamRequest = new Request(GRAPHQL_ENDPOINT, teamOptions)

    const teamResponse = await fetch(teamRequest)
    const teamBody = await teamResponse.json()
    if (teamBody.errors) {
      console.error('Error while inserting team game', { errors: teamBody.errors, teamVariables })
      throw teamBody.errors
    }
    const createdTeamGameId = teamBody.data.createTeamGame.id
    game.teamGameIds.push(createdTeamGameId)
  }))

  return game
}

const deleteGame = async (id) => {
  const variables = {
    id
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
    console.error('Error while deleting game', { errors: body.errors, variables })
    throw body.errors
  }
  const game = body.data.deleteGame
  return game
}

const deleteTeamGame = async (id) => {
  const variables = {
    id
  }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_DELETE_TEAM_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    console.error('Error while deleting team game', { errors: body.errors, variables })
    throw body.errors
  }
  const game = body.data.deleteTeamGame
  return game
}

const getUnfinishedImportGames = async () => {
  let variables = {}

  const getBody = () => JSON.stringify({ query: QUERY_LIST_UNIMPORTED_GAMES, variables })

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: getBody()
  }

  let unfinishedImportGames = []

  while (variables.nextToken !== null) {
    const request = new Request(GRAPHQL_ENDPOINT, options)

    statusCode = 200
    body = null
    apiResponse = null
    apiResponse = await fetch(request)
    body = await apiResponse.json()
    if (body.errors) {
      console.error('Failed to find unfinished import games for team season', {
        errors: body.errors,
        statusCode,
        body: JSON.stringify(body)
      })
      return
    }
    unfinishedImportGames = unfinishedImportGames.concat(body.data.listGames.items)
    variables.nextToken = body.data.listGames.nextToken
    options.body = getBody()
  }

  return unfinishedImportGames
}

const setGameFinishedImport = async (id) => {
  const variables = { id }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: MUTATION_SET_GAME_FINISHED_IMPORT, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  let response = await fetch(request)
  let body = await response.json()
  if (body.errors) {
    console.error('Error while setting game finished import', { errors: body.errors, variables })
    throw body.errors
  }
  const game = body.data.updateGame
  return game
}

const getTeamGameImportStatuses = async (teamId, seasonId) => {
  let variables = { teamId }

  const getBody = () => JSON.stringify({ query: QUERY_GET_TEAM_GAME_IMPORT_STATUSES, variables })

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: getBody()
  }

  let games = []

  while (variables.nextToken !== null) {
    const request = new Request(GRAPHQL_ENDPOINT, options)

    body = null
    apiResponse = null
    apiResponse = await fetch(request)
    body = await apiResponse.json()
    if (body.errors) {
      console.error('Failed to get team game import statuses', {
        errors: body.errors,
        body: JSON.stringify(body)
      })
      throw body.errors
    }
    games = [
      ...games,
      ...body.data.teamGamesByTeamId.items
        .map(({ game }) => game)
        .filter(({ season: { id: databaseSeasonId } }) => databaseSeasonId === seasonId)
        .map(({ id, importState }) => ({ id, importState }))
    ]
    variables.nextToken = body.data.teamGamesByTeamId.nextToken
    options.body = getBody()
  }

  return games
}

module.exports = {
  findGamesForTeamSeason,
  getGame,
  updateGame,
  insertGame,
  deleteGame,
  getUnfinishedImportGames,
  setGameFinishedImport,
  deleteTeamGame,
  getTeamGameImportStatuses,
}