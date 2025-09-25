/* Amplify Params - DO NOT EDIT
	API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
	API_NHLPREDICTIONS_GRAPHQLAPIIDOUTPUT
	API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT
	ENV
	FUNCTION_MODELAPI_NAME
	REGION
Amplify Params - DO NOT EDIT *//*
Copyright 2017 - 2017 Amazon.com, Inc. or its affiliates. All Rights Reserved.
Licensed under the Apache License, Version 2.0 (the "License"). You may not use this file except in compliance with the License. A copy of the License is located at
    http://aws.amazon.com/apache2.0/
or in the "license" file accompanying this file. This file is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and limitations under the License.
*/

const express = require('express')
const bodyParser = require('body-parser')
const awsServerlessExpressMiddleware = require('aws-serverless-express/middleware')

const AWS = require('aws-sdk')
const lambda = new AWS.Lambda({
  region: process.env.REGION
})

const graphqlEndpoint = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const apiKey = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT
const FUNCTION_BET_NHL = "arn:aws:lambda:ap-southeast-1:767397716405:function:betnhl"

// declare a new express app
const app = express()
app.use(bodyParser.json())
app.use(awsServerlessExpressMiddleware.eventContext())

// Enable CORS for all methods
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*")
  res.header("Access-Control-Allow-Headers", "*")
  next()
})

const getModelApiPayload = (gameId) => ({
  "httpMethod": "GET",
  "path": "/data/game/" + gameId,
  "queryStringParameters": {
    "force": "true"
  },
  "headers": {
    "Content-Type": "application/json"
  },
  "body": "{\"msg\":\"Hello from predictApi\"}"
})

const storePredictionInDB = async ({ homeTeamWinProbability, modelName }, gameID) => {
  const mutation = `
  mutation CREATE_MODEL_RESULT($gameID: ID!, $homeTeamWinChance: Float!, $modelName: String!) {
    createModelResult(input: {gameID: $gameID, homeTeamWinChance: $homeTeamWinChance, modelName: $modelName}) {
      id
      createdAt
      gameID
      modelName
      homeTeamWinChance
      updatedAt
    }
  }
  `

  const variables = {
    gameID,
    homeTeamWinChance: homeTeamWinProbability,
    modelName,
  }

  try {
    const response = await fetch(graphqlEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey
      },
      body: JSON.stringify({
        query: mutation,
        variables: variables
      })
    })
    const responseData = await response.json()

    if (responseData.errors?.length) {
      console.error('Failed to create ModelResult', { variables, errors: responseData.errors, response: responseData })
      throw 'Failed to create ModelResult'
    }

    console.log('Stored prediction:', responseData)
    return responseData.data.createModelResult
  } catch (error) {
    console.error('Error storing prediction:', error)
  }
}

app.get('/predict/game/:gameId', function (req, res) {// Prepare the parameters to invoke the modelApi function
  const { gameId } = req.params
  console.log('gameId', gameId)

  const modelApiParams = {
    FunctionName: process.env.FUNCTION_MODELAPI_NAME,
    InvocationType: "RequestResponse",
    Payload: JSON.stringify(getModelApiPayload(gameId))
  }

  lambda.invoke(modelApiParams, (error, modelApiResponse) => {
    if (error) {
      console.error(error)
      return res.status(500).json({ error: "Error calling modelApi function" }, error)
    }

    console.log('modelApiResponse', modelApiResponse)
    const payload = JSON.parse(modelApiResponse.Payload)
    console.log('Received modelApi payload', payload)

    if (modelApiResponse.FunctionError) {
      console.error('modelApi function error', { response: modelApiResponse, payload })
      return res.status(500).json({ error: "Error calling modelApi function" })
    }

    const { playerRows } = JSON.parse(payload.body)
    console.log('Got playerRows from modelApi', playerRows)

    const betnhlParams = {
      FunctionName: FUNCTION_BET_NHL,
      InvocationType: "RequestResponse",
      Payload: JSON.stringify(playerRows)
    }

    lambda.invoke(betnhlParams, (error, betnhlResponse) => {
      if (error) {
        console.error(error)
        return res.status(500).json({ error: "Error calling betnhl function" })
      }

      console.log('betnhlResponse', betnhlResponse)
      const payload = JSON.parse(betnhlResponse.Payload)
      console.log('Received betnhl payload', payload)

      if (betnhlResponse.FunctionError) {
        console.error('betnhl function error', { response: betnhlResponse, payload })
        return res.status(500).json({ error: "Error calling betnhl function" })
      }

      const predictions = JSON.parse(payload)
      console.log('Predictions from betnhl', predictions)

      Promise.all(predictions.map(prediction => storePredictionInDB(prediction, gameId)))
        .then(results => {
          console.log("All predictions stored:", results)
          res.json(results) // Send back the original predictions array or the results from the DB
        })
        .catch(storeError => {
          console.error("Error storing predictions:", storeError)
          res.status(500).json({ error: `Failed to store predictions for game ${gameId}` })
        })
    })
  })
})

app.listen(3000, function () {
  console.log("App started")
})

// Export the app object. When executing the application local this does nothing. However,
// to port it to AWS Lambda we will create a wrapper around that will load the app from
// this file
module.exports = app
