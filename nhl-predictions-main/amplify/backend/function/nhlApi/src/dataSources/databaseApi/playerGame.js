const { default: fetch, Request } = require('node-fetch');

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT;
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT;

const QUERY_FIND_PLAYER_GAME = /* GraphQL */ `
  query LIST_PLAYER_GAMES($playerID: ID!, $gameID: ID!) {
    listPlayerGames(filter: {playerID: {eq: $playerID}, gameID: {eq: $gameID}}) {
      items {
        id
      }
    }
  }
`;

const QUERY_FIND_PLAYER_GAMES_FOR_GAME = /* GraphQL */ `
  query FIND_PLAYER_GAMES_FOR_GAME($gameID: ID!) {
    playerGamesByGameIDAndPlayerID(gameID: $gameID) {
      items {
        id
      }
    }
  }
`;

const MUTATION_INSERT_PLAYER_GAME = /* GraphQL */ `
  mutation CREATE_PLAYER_GAME($input: CreatePlayerGameInput!) {
    createPlayerGame(input: $input) {
        id
    }
  }
`;

const MUTATION_DELETE_PLAYER_GAME = /* GraphQL */ `
  mutation DELETE_PLAYER_GAME($id: ID!) {
    deletePlayerGame(input: {id: $id}) {
      id
    }
  }
`;

const findPlayerGame = async (databasePlayer, databaseGame) => {
    const variables = {
        playerID: databasePlayer.id,
        gameID: databaseGame.id,
    }

    /** @type {import('node-fetch').RequestInit} */
    const options = {
        method: 'POST',
        headers: {
            'x-api-key': GRAPHQL_API_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: QUERY_FIND_PLAYER_GAME, variables })
    };

    const request = new Request(GRAPHQL_ENDPOINT, options);

    statusCode = 200;
    body = null;
    apiResponse = null;

    apiResponse = await fetch(request);
    body = await apiResponse.json();
    if (body.errors) statusCode = 400;

    if (body.errors) {
        console.error('Failed to list player game', {
            statusCode,
            body: JSON.stringify(body)
        })
        return
    }
    return body.data.listPlayerGames.items[0]
}

const findPlayerGamesForGame = async (id) => {
    const variables = {
        gameID: id,
    }

    /** @type {import('node-fetch').RequestInit} */
    const options = {
        method: 'POST',
        headers: {
            'x-api-key': GRAPHQL_API_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: QUERY_FIND_PLAYER_GAMES_FOR_GAME, variables })
    };

    const request = new Request(GRAPHQL_ENDPOINT, options);

    statusCode = 200;
    body = null;
    apiResponse = null;

    apiResponse = await fetch(request);
    body = await apiResponse.json();
    if (body.errors) statusCode = 400;

    if (body.errors) {
        console.error('Failed to list player games for game', {
            statusCode,
            body: JSON.stringify(body)
        })
        return
    }
    return body.data.playerGamesByGameIDAndPlayerID.items
}

const insertPlayerGame = async (playerID, gameID, teamSide, stats) => {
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
    };

    const request = new Request(GRAPHQL_ENDPOINT, options);

    let response = await fetch(request);
    let body = await response.json();
    if (body.errors) {
        statusCode = 400;
        console.error('Error while inserting playerGame', { errors: body.errors, variables: JSON.stringify(variables, null, 2) })
    }
    const playerGame = body.data.createPlayerGame
    return playerGame
}

const deletePlayerGame = async (id) => {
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
        body: JSON.stringify({ query: MUTATION_DELETE_PLAYER_GAME, variables })
    };

    const request = new Request(GRAPHQL_ENDPOINT, options);

    let response = await fetch(request);
    let body = await response.json();
    if (body.errors) {
        statusCode = 400;
        console.error('Error while deleting player game', { errors: body.errors, variables })
    }
    const player = body.data.deletePlayerGame
    return player
}

module.exports = { findPlayerGame, findPlayerGamesForGame, insertPlayerGame, deletePlayerGame }