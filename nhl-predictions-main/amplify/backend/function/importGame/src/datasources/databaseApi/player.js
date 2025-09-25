const { default: fetch, Request } = require('node-fetch');

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT;
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT;

const QUERY_GET_PLAYER_BY_NHL_ID = /* GraphQL */ `
  query GET_PLAYER_BY_NHL_ID($nhlID: Int!) {
    playersByNhlID(nhlID: $nhlID) {
      items {
        id
        nhlID
        firstName
        lastName
      }
    }
  }
`;

const MUTATION_INSERT_PLAYER = /* GraphQL */ `
  mutation CREATE_PLAYER($input: CreatePlayerInput!) {
    createPlayer(input: $input) {
        id
        nhlID
        firstName
        lastName
    }
  }
`;

const findByNhlID = async (nhlID) => {
    const variables = {
        nhlID,
    }

    /** @type {import('node-fetch').RequestInit} */
    const options = {
        method: 'POST',
        headers: {
            'x-api-key': GRAPHQL_API_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: QUERY_GET_PLAYER_BY_NHL_ID, variables })
    };

    const request = new Request(GRAPHQL_ENDPOINT, options);

    const apiResponse = await fetch(request);
    const body = await apiResponse.json();

    if (body.errors) {
        console.error('Failed to list players', body)
        return
    }
    return body.data.playersByNhlID.items[0]
}

const insert = async (apiPlayer, databaseTeamId) => {
    const variables = {
        input: {
            nhlID: apiPlayer.playerId,
            teamPlayersId: databaseTeamId,
            firstName: apiPlayer.firstName.default.trim(),
            lastName: apiPlayer.lastName.default.trim(),
        }
    }

    /** @type {import('node-fetch').RequestInit} */
    const options = {
        method: 'POST',
        headers: {
            'x-api-key': GRAPHQL_API_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: MUTATION_INSERT_PLAYER, variables })
    };

    const request = new Request(GRAPHQL_ENDPOINT, options);

    let response = await fetch(request);
    let body = await response.json();
    if (body.errors) {
        console.error('Error while inserting player', body.errors)
    }
    return body.data.createPlayer
}

module.exports = { findByNhlID, insert }