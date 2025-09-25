/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getPlayer = /* GraphQL */ `query GetPlayer($id: ID!) {
  getPlayer(id: $id) {
    id
    nhlID
    currentTeam {
      id
      nhlID
      fullName
      abbrev
      createdAt
      updatedAt
      __typename
    }
    firstName
    lastName
    games {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    teamPlayersId
    __typename
  }
}
` as GeneratedQuery<APITypes.GetPlayerQueryVariables, APITypes.GetPlayerQuery>;
export const listPlayers = /* GraphQL */ `query ListPlayers(
  $filter: ModelPlayerFilterInput
  $limit: Int
  $nextToken: String
) {
  listPlayers(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      nhlID
      firstName
      lastName
      createdAt
      updatedAt
      teamPlayersId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPlayersQueryVariables,
  APITypes.ListPlayersQuery
>;
export const playersByNhlID = /* GraphQL */ `query PlayersByNhlID(
  $nhlID: Int!
  $sortDirection: ModelSortDirection
  $filter: ModelPlayerFilterInput
  $limit: Int
  $nextToken: String
) {
  playersByNhlID(
    nhlID: $nhlID
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      nhlID
      firstName
      lastName
      createdAt
      updatedAt
      teamPlayersId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.PlayersByNhlIDQueryVariables,
  APITypes.PlayersByNhlIDQuery
>;
export const getTeam = /* GraphQL */ `query GetTeam($id: ID!) {
  getTeam(id: $id) {
    id
    nhlID
    fullName
    abbrev
    games {
      nextToken
      __typename
    }
    players {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetTeamQueryVariables, APITypes.GetTeamQuery>;
export const listTeams = /* GraphQL */ `query ListTeams(
  $filter: ModelTeamFilterInput
  $limit: Int
  $nextToken: String
) {
  listTeams(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      nhlID
      fullName
      abbrev
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListTeamsQueryVariables, APITypes.ListTeamsQuery>;
export const teamsByNhlID = /* GraphQL */ `query TeamsByNhlID(
  $nhlID: Int!
  $sortDirection: ModelSortDirection
  $filter: ModelTeamFilterInput
  $limit: Int
  $nextToken: String
) {
  teamsByNhlID(
    nhlID: $nhlID
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      nhlID
      fullName
      abbrev
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.TeamsByNhlIDQueryVariables,
  APITypes.TeamsByNhlIDQuery
>;
export const getSeason = /* GraphQL */ `query GetSeason($id: ID!) {
  getSeason(id: $id) {
    id
    nhlID
    games {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetSeasonQueryVariables, APITypes.GetSeasonQuery>;
export const listSeasons = /* GraphQL */ `query ListSeasons(
  $filter: ModelSeasonFilterInput
  $limit: Int
  $nextToken: String
) {
  listSeasons(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      nhlID
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListSeasonsQueryVariables,
  APITypes.ListSeasonsQuery
>;
export const seasonsByNhlID = /* GraphQL */ `query SeasonsByNhlID(
  $nhlID: Int!
  $sortDirection: ModelSortDirection
  $filter: ModelSeasonFilterInput
  $limit: Int
  $nextToken: String
) {
  seasonsByNhlID(
    nhlID: $nhlID
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      nhlID
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.SeasonsByNhlIDQueryVariables,
  APITypes.SeasonsByNhlIDQuery
>;
export const getGame = /* GraphQL */ `query GetGame($id: ID!) {
  getGame(id: $id) {
    id
    nhlID
    season {
      id
      nhlID
      createdAt
      updatedAt
      __typename
    }
    startTime
    state
    awayScore
    homeScore
    awayTeamID
    homeTeamID
    teams {
      nextToken
      __typename
    }
    players {
      nextToken
      __typename
    }
    importState
    modelResults {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    seasonGamesId
    __typename
  }
}
` as GeneratedQuery<APITypes.GetGameQueryVariables, APITypes.GetGameQuery>;
export const listGames = /* GraphQL */ `query ListGames(
  $filter: ModelGameFilterInput
  $limit: Int
  $nextToken: String
) {
  listGames(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      nhlID
      startTime
      state
      awayScore
      homeScore
      awayTeamID
      homeTeamID
      importState
      createdAt
      updatedAt
      seasonGamesId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListGamesQueryVariables, APITypes.ListGamesQuery>;
export const gamesByNhlID = /* GraphQL */ `query GamesByNhlID(
  $nhlID: Int!
  $sortDirection: ModelSortDirection
  $filter: ModelGameFilterInput
  $limit: Int
  $nextToken: String
) {
  gamesByNhlID(
    nhlID: $nhlID
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      nhlID
      startTime
      state
      awayScore
      homeScore
      awayTeamID
      homeTeamID
      importState
      createdAt
      updatedAt
      seasonGamesId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GamesByNhlIDQueryVariables,
  APITypes.GamesByNhlIDQuery
>;
export const getPlayerGame = /* GraphQL */ `query GetPlayerGame($id: ID!) {
  getPlayerGame(id: $id) {
    id
    playerID
    gameID
    player {
      id
      nhlID
      firstName
      lastName
      createdAt
      updatedAt
      teamPlayersId
      __typename
    }
    game {
      id
      nhlID
      startTime
      state
      awayScore
      homeScore
      awayTeamID
      homeTeamID
      importState
      createdAt
      updatedAt
      seasonGamesId
      __typename
    }
    teamSide
    stats {
      position
      goals
      assists
      points
      plusMinus
      penaltyMinutes
      timeOnIce
      savePercentage
      goalsAgainst
      corsiFor
      corsiAgainst
      fenwickForPercent
      fenwickForPercentRelative
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetPlayerGameQueryVariables,
  APITypes.GetPlayerGameQuery
>;
export const listPlayerGames = /* GraphQL */ `query ListPlayerGames(
  $filter: ModelPlayerGameFilterInput
  $limit: Int
  $nextToken: String
) {
  listPlayerGames(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      playerID
      gameID
      teamSide
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListPlayerGamesQueryVariables,
  APITypes.ListPlayerGamesQuery
>;
export const playerGamesByPlayerIDAndGameID = /* GraphQL */ `query PlayerGamesByPlayerIDAndGameID(
  $playerID: ID!
  $gameID: ModelIDKeyConditionInput
  $sortDirection: ModelSortDirection
  $filter: ModelPlayerGameFilterInput
  $limit: Int
  $nextToken: String
) {
  playerGamesByPlayerIDAndGameID(
    playerID: $playerID
    gameID: $gameID
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      playerID
      gameID
      teamSide
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.PlayerGamesByPlayerIDAndGameIDQueryVariables,
  APITypes.PlayerGamesByPlayerIDAndGameIDQuery
>;
export const playerGamesByGameIDAndPlayerID = /* GraphQL */ `query PlayerGamesByGameIDAndPlayerID(
  $gameID: ID!
  $playerID: ModelIDKeyConditionInput
  $sortDirection: ModelSortDirection
  $filter: ModelPlayerGameFilterInput
  $limit: Int
  $nextToken: String
) {
  playerGamesByGameIDAndPlayerID(
    gameID: $gameID
    playerID: $playerID
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      playerID
      gameID
      teamSide
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.PlayerGamesByGameIDAndPlayerIDQueryVariables,
  APITypes.PlayerGamesByGameIDAndPlayerIDQuery
>;
export const getModelResult = /* GraphQL */ `query GetModelResult($id: ID!) {
  getModelResult(id: $id) {
    id
    createdAt
    gameID
    game {
      id
      nhlID
      startTime
      state
      awayScore
      homeScore
      awayTeamID
      homeTeamID
      importState
      createdAt
      updatedAt
      seasonGamesId
      __typename
    }
    modelName
    homeTeamWinChance
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetModelResultQueryVariables,
  APITypes.GetModelResultQuery
>;
export const listModelResults = /* GraphQL */ `query ListModelResults(
  $filter: ModelModelResultFilterInput
  $limit: Int
  $nextToken: String
) {
  listModelResults(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      createdAt
      gameID
      modelName
      homeTeamWinChance
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListModelResultsQueryVariables,
  APITypes.ListModelResultsQuery
>;
export const modelResultsByGameIDAndCreatedAt = /* GraphQL */ `query ModelResultsByGameIDAndCreatedAt(
  $gameID: ID!
  $createdAt: ModelStringKeyConditionInput
  $sortDirection: ModelSortDirection
  $filter: ModelModelResultFilterInput
  $limit: Int
  $nextToken: String
) {
  modelResultsByGameIDAndCreatedAt(
    gameID: $gameID
    createdAt: $createdAt
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      createdAt
      gameID
      modelName
      homeTeamWinChance
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ModelResultsByGameIDAndCreatedAtQueryVariables,
  APITypes.ModelResultsByGameIDAndCreatedAtQuery
>;
export const getTeamGame = /* GraphQL */ `query GetTeamGame($id: ID!) {
  getTeamGame(id: $id) {
    id
    teamId
    gameId
    team {
      id
      nhlID
      fullName
      abbrev
      createdAt
      updatedAt
      __typename
    }
    game {
      id
      nhlID
      startTime
      state
      awayScore
      homeScore
      awayTeamID
      homeTeamID
      importState
      createdAt
      updatedAt
      seasonGamesId
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTeamGameQueryVariables,
  APITypes.GetTeamGameQuery
>;
export const listTeamGames = /* GraphQL */ `query ListTeamGames(
  $filter: ModelTeamGameFilterInput
  $limit: Int
  $nextToken: String
) {
  listTeamGames(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      teamId
      gameId
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListTeamGamesQueryVariables,
  APITypes.ListTeamGamesQuery
>;
export const teamGamesByTeamId = /* GraphQL */ `query TeamGamesByTeamId(
  $teamId: ID!
  $sortDirection: ModelSortDirection
  $filter: ModelTeamGameFilterInput
  $limit: Int
  $nextToken: String
) {
  teamGamesByTeamId(
    teamId: $teamId
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      teamId
      gameId
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.TeamGamesByTeamIdQueryVariables,
  APITypes.TeamGamesByTeamIdQuery
>;
export const teamGamesByGameId = /* GraphQL */ `query TeamGamesByGameId(
  $gameId: ID!
  $sortDirection: ModelSortDirection
  $filter: ModelTeamGameFilterInput
  $limit: Int
  $nextToken: String
) {
  teamGamesByGameId(
    gameId: $gameId
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      teamId
      gameId
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.TeamGamesByGameIdQueryVariables,
  APITypes.TeamGamesByGameIdQuery
>;
