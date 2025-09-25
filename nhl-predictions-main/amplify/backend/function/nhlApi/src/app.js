/* Amplify Params - DO NOT EDIT
  API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
  API_NHLPREDICTIONS_GRAPHQLAPIIDOUTPUT
  API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT
  ENV
  REGION
Amplify Params - DO NOT EDIT */
const express = require('express')
const bodyParser = require('body-parser')
const awsServerlessExpressMiddleware = require('aws-serverless-express/middleware')
const nhlApi = require('./dataSources/nhlApi')
const databaseApi = require('./dataSources/databaseApi')
const importTeamSeasonGames = require('./importTeamSeasonGames')
const updateGame = require('./updateGame')

// declare a new express app
const app = express()
app.use(bodyParser.json())
app.use(awsServerlessExpressMiddleware.eventContext())

// Enable CORS for all methods
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*")
  res.header("Access-Control-Allow-Headers", "*")
  next()
});

app.get('/import/seasons', async function (req, res) {
  const [
    apiSeasons,
    databaseSeasons
  ] = await Promise.all([
    nhlApi.getSeasons(),
    databaseApi.listSeasons()
  ])

  const response = {
    existing: 0,
    inserted: 0,
  }
  console.log('seasons', { apiSeasons, databaseSeasons })

  await Promise.all(apiSeasons.map(async apiSeason => {
    const databaseSeason = databaseSeasons.find(databaseSeason => databaseSeason.nhlID === apiSeason)
    if (!databaseSeason) {
      await databaseApi.insertSeason(apiSeason)
      response.inserted++
      return
    }

    response.existing++
  }))


  console.log('Result', JSON.stringify(response, null, 2))
  res.json({
    statusCode,
    body: JSON.stringify(response)
  })
})

app.get('/import/teams', async function (req, res) {
  const [
    apiTeams,
    databaseTeams
  ] = await Promise.all([
    nhlApi.getTeams(),
    databaseApi.listTeams()
  ])

  const response = {
    existing: 0,
    inserted: 0,
    updated: 0,
  }

  await Promise.all(apiTeams.map(async apiTeam => {
    const databaseTeam = databaseTeams.find(databaseTeam => databaseTeam.nhlID === apiTeam.id)
    if (!databaseTeam) {
      await databaseApi.insertTeam(apiTeam)
      response.inserted++
      return
    }

    const teamIsSame = databaseTeam.abbrev === apiTeam.rawTricode && databaseTeam.fullName === apiTeam.fullName
    if (teamIsSame) {
      response.existing++
      return
    }

    console.log('Team has changed since last time, updating database...', { apiTeam, databaseTeam })
    await databaseApi.updateTeam(databaseTeam.id, apiTeam)
    response.updated++
  }))

  console.log('Result', JSON.stringify(response, null, 2))
  res.json({
    statusCode,
    body: JSON.stringify(response)
  })
})

app.get('/import/teams/:teamId/seasons/:seasonId/games', async function (req, res) {
  const { teamId, seasonId } = req.params
  const { limit } = req.query

  if (!teamId || !seasonId) {
    res.json({
      statusCode: 202,
      body: JSON.stringify({ missingParameters: { teamId: !teamId, seasonId: !seasonId } })
    })
    return
  }

  try {
    await importTeamSeasonGames(teamId, seasonId, limit, res)
  } catch (error) {
    console.error('Failed to import team season games', error)
    res.status(400).json({ errors: [error] })
  }
})

app.get('/import/teams/:teamId/seasons/:seasonId/games/status', async function (req, res) {
  const { teamId, seasonId } = req.params

  if (!teamId || !seasonId) {
    res.json({
      statusCode: 202,
      body: JSON.stringify({ missingParameters: { teamId: !teamId, seasonId: !seasonId } })
    })
    return
  }

  let games
  try {
    games = await databaseApi.getTeamGameImportStatuses(teamId, seasonId)
  } catch (error) {
    console.error('Failed to get team season game import statuses', error)
    res.status(400).json({ errors: [error] })
  }

  console.log('Result', games)
  res.json({
    statusCode: 200,
    body: games
  })
})

app.get('/update/games/:gameId', async (req, res) => {
  const { gameId } = req.params

  if (!gameId) {
    res.json({
      statusCode: 202,
      body: JSON.stringify({ missingParameters: { gameId: !teamId } })
    })
    return
  }

  const result = await updateGame(gameId, res)

  console.log('Result', result)
  return res.json({
    statusCode: 200,
    result,
  })
})

app.listen(3000, function () {
  console.log("App started")
});

// Export the app object. When executing the application local this does nothing. However,
// to port it to AWS Lambda we will create a wrapper around that will load the app from
// this file
module.exports = app
