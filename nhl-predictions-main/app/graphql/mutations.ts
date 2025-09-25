/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createPlayer = /* GraphQL */ `mutation CreatePlayer(
  $input: CreatePlayerInput!
  $condition: ModelPlayerConditionInput
) {
  createPlayer(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreatePlayerMutationVariables,
  APITypes.CreatePlayerMutation
>;
export const updatePlayer = /* GraphQL */ `mutation UpdatePlayer(
  $input: UpdatePlayerInput!
  $condition: ModelPlayerConditionInput
) {
  updatePlayer(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdatePlayerMutationVariables,
  APITypes.UpdatePlayerMutation
>;
export const deletePlayer = /* GraphQL */ `mutation DeletePlayer(
  $input: DeletePlayerInput!
  $condition: ModelPlayerConditionInput
) {
  deletePlayer(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeletePlayerMutationVariables,
  APITypes.DeletePlayerMutation
>;
export const createTeam = /* GraphQL */ `mutation CreateTeam(
  $input: CreateTeamInput!
  $condition: ModelTeamConditionInput
) {
  createTeam(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateTeamMutationVariables,
  APITypes.CreateTeamMutation
>;
export const updateTeam = /* GraphQL */ `mutation UpdateTeam(
  $input: UpdateTeamInput!
  $condition: ModelTeamConditionInput
) {
  updateTeam(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateTeamMutationVariables,
  APITypes.UpdateTeamMutation
>;
export const deleteTeam = /* GraphQL */ `mutation DeleteTeam(
  $input: DeleteTeamInput!
  $condition: ModelTeamConditionInput
) {
  deleteTeam(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteTeamMutationVariables,
  APITypes.DeleteTeamMutation
>;
export const createSeason = /* GraphQL */ `mutation CreateSeason(
  $input: CreateSeasonInput!
  $condition: ModelSeasonConditionInput
) {
  createSeason(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateSeasonMutationVariables,
  APITypes.CreateSeasonMutation
>;
export const updateSeason = /* GraphQL */ `mutation UpdateSeason(
  $input: UpdateSeasonInput!
  $condition: ModelSeasonConditionInput
) {
  updateSeason(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateSeasonMutationVariables,
  APITypes.UpdateSeasonMutation
>;
export const deleteSeason = /* GraphQL */ `mutation DeleteSeason(
  $input: DeleteSeasonInput!
  $condition: ModelSeasonConditionInput
) {
  deleteSeason(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteSeasonMutationVariables,
  APITypes.DeleteSeasonMutation
>;
export const createGame = /* GraphQL */ `mutation CreateGame(
  $input: CreateGameInput!
  $condition: ModelGameConditionInput
) {
  createGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateGameMutationVariables,
  APITypes.CreateGameMutation
>;
export const updateGame = /* GraphQL */ `mutation UpdateGame(
  $input: UpdateGameInput!
  $condition: ModelGameConditionInput
) {
  updateGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateGameMutationVariables,
  APITypes.UpdateGameMutation
>;
export const deleteGame = /* GraphQL */ `mutation DeleteGame(
  $input: DeleteGameInput!
  $condition: ModelGameConditionInput
) {
  deleteGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteGameMutationVariables,
  APITypes.DeleteGameMutation
>;
export const createPlayerGame = /* GraphQL */ `mutation CreatePlayerGame(
  $input: CreatePlayerGameInput!
  $condition: ModelPlayerGameConditionInput
) {
  createPlayerGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreatePlayerGameMutationVariables,
  APITypes.CreatePlayerGameMutation
>;
export const updatePlayerGame = /* GraphQL */ `mutation UpdatePlayerGame(
  $input: UpdatePlayerGameInput!
  $condition: ModelPlayerGameConditionInput
) {
  updatePlayerGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdatePlayerGameMutationVariables,
  APITypes.UpdatePlayerGameMutation
>;
export const deletePlayerGame = /* GraphQL */ `mutation DeletePlayerGame(
  $input: DeletePlayerGameInput!
  $condition: ModelPlayerGameConditionInput
) {
  deletePlayerGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeletePlayerGameMutationVariables,
  APITypes.DeletePlayerGameMutation
>;
export const createModelResult = /* GraphQL */ `mutation CreateModelResult(
  $input: CreateModelResultInput!
  $condition: ModelModelResultConditionInput
) {
  createModelResult(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateModelResultMutationVariables,
  APITypes.CreateModelResultMutation
>;
export const updateModelResult = /* GraphQL */ `mutation UpdateModelResult(
  $input: UpdateModelResultInput!
  $condition: ModelModelResultConditionInput
) {
  updateModelResult(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateModelResultMutationVariables,
  APITypes.UpdateModelResultMutation
>;
export const deleteModelResult = /* GraphQL */ `mutation DeleteModelResult(
  $input: DeleteModelResultInput!
  $condition: ModelModelResultConditionInput
) {
  deleteModelResult(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteModelResultMutationVariables,
  APITypes.DeleteModelResultMutation
>;
export const createTeamGame = /* GraphQL */ `mutation CreateTeamGame(
  $input: CreateTeamGameInput!
  $condition: ModelTeamGameConditionInput
) {
  createTeamGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateTeamGameMutationVariables,
  APITypes.CreateTeamGameMutation
>;
export const updateTeamGame = /* GraphQL */ `mutation UpdateTeamGame(
  $input: UpdateTeamGameInput!
  $condition: ModelTeamGameConditionInput
) {
  updateTeamGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateTeamGameMutationVariables,
  APITypes.UpdateTeamGameMutation
>;
export const deleteTeamGame = /* GraphQL */ `mutation DeleteTeamGame(
  $input: DeleteTeamGameInput!
  $condition: ModelTeamGameConditionInput
) {
  deleteTeamGame(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteTeamGameMutationVariables,
  APITypes.DeleteTeamGameMutation
>;
