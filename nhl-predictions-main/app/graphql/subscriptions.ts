/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreatePlayer = /* GraphQL */ `subscription OnCreatePlayer($filter: ModelSubscriptionPlayerFilterInput) {
  onCreatePlayer(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePlayerSubscriptionVariables,
  APITypes.OnCreatePlayerSubscription
>;
export const onUpdatePlayer = /* GraphQL */ `subscription OnUpdatePlayer($filter: ModelSubscriptionPlayerFilterInput) {
  onUpdatePlayer(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePlayerSubscriptionVariables,
  APITypes.OnUpdatePlayerSubscription
>;
export const onDeletePlayer = /* GraphQL */ `subscription OnDeletePlayer($filter: ModelSubscriptionPlayerFilterInput) {
  onDeletePlayer(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePlayerSubscriptionVariables,
  APITypes.OnDeletePlayerSubscription
>;
export const onCreateTeam = /* GraphQL */ `subscription OnCreateTeam($filter: ModelSubscriptionTeamFilterInput) {
  onCreateTeam(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTeamSubscriptionVariables,
  APITypes.OnCreateTeamSubscription
>;
export const onUpdateTeam = /* GraphQL */ `subscription OnUpdateTeam($filter: ModelSubscriptionTeamFilterInput) {
  onUpdateTeam(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTeamSubscriptionVariables,
  APITypes.OnUpdateTeamSubscription
>;
export const onDeleteTeam = /* GraphQL */ `subscription OnDeleteTeam($filter: ModelSubscriptionTeamFilterInput) {
  onDeleteTeam(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTeamSubscriptionVariables,
  APITypes.OnDeleteTeamSubscription
>;
export const onCreateSeason = /* GraphQL */ `subscription OnCreateSeason($filter: ModelSubscriptionSeasonFilterInput) {
  onCreateSeason(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateSeasonSubscriptionVariables,
  APITypes.OnCreateSeasonSubscription
>;
export const onUpdateSeason = /* GraphQL */ `subscription OnUpdateSeason($filter: ModelSubscriptionSeasonFilterInput) {
  onUpdateSeason(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateSeasonSubscriptionVariables,
  APITypes.OnUpdateSeasonSubscription
>;
export const onDeleteSeason = /* GraphQL */ `subscription OnDeleteSeason($filter: ModelSubscriptionSeasonFilterInput) {
  onDeleteSeason(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteSeasonSubscriptionVariables,
  APITypes.OnDeleteSeasonSubscription
>;
export const onCreateGame = /* GraphQL */ `subscription OnCreateGame($filter: ModelSubscriptionGameFilterInput) {
  onCreateGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateGameSubscriptionVariables,
  APITypes.OnCreateGameSubscription
>;
export const onUpdateGame = /* GraphQL */ `subscription OnUpdateGame($filter: ModelSubscriptionGameFilterInput) {
  onUpdateGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateGameSubscriptionVariables,
  APITypes.OnUpdateGameSubscription
>;
export const onDeleteGame = /* GraphQL */ `subscription OnDeleteGame($filter: ModelSubscriptionGameFilterInput) {
  onDeleteGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteGameSubscriptionVariables,
  APITypes.OnDeleteGameSubscription
>;
export const onCreatePlayerGame = /* GraphQL */ `subscription OnCreatePlayerGame(
  $filter: ModelSubscriptionPlayerGameFilterInput
) {
  onCreatePlayerGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreatePlayerGameSubscriptionVariables,
  APITypes.OnCreatePlayerGameSubscription
>;
export const onUpdatePlayerGame = /* GraphQL */ `subscription OnUpdatePlayerGame(
  $filter: ModelSubscriptionPlayerGameFilterInput
) {
  onUpdatePlayerGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdatePlayerGameSubscriptionVariables,
  APITypes.OnUpdatePlayerGameSubscription
>;
export const onDeletePlayerGame = /* GraphQL */ `subscription OnDeletePlayerGame(
  $filter: ModelSubscriptionPlayerGameFilterInput
) {
  onDeletePlayerGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeletePlayerGameSubscriptionVariables,
  APITypes.OnDeletePlayerGameSubscription
>;
export const onCreateModelResult = /* GraphQL */ `subscription OnCreateModelResult(
  $filter: ModelSubscriptionModelResultFilterInput
) {
  onCreateModelResult(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateModelResultSubscriptionVariables,
  APITypes.OnCreateModelResultSubscription
>;
export const onUpdateModelResult = /* GraphQL */ `subscription OnUpdateModelResult(
  $filter: ModelSubscriptionModelResultFilterInput
) {
  onUpdateModelResult(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateModelResultSubscriptionVariables,
  APITypes.OnUpdateModelResultSubscription
>;
export const onDeleteModelResult = /* GraphQL */ `subscription OnDeleteModelResult(
  $filter: ModelSubscriptionModelResultFilterInput
) {
  onDeleteModelResult(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteModelResultSubscriptionVariables,
  APITypes.OnDeleteModelResultSubscription
>;
export const onCreateTeamGame = /* GraphQL */ `subscription OnCreateTeamGame($filter: ModelSubscriptionTeamGameFilterInput) {
  onCreateTeamGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTeamGameSubscriptionVariables,
  APITypes.OnCreateTeamGameSubscription
>;
export const onUpdateTeamGame = /* GraphQL */ `subscription OnUpdateTeamGame($filter: ModelSubscriptionTeamGameFilterInput) {
  onUpdateTeamGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTeamGameSubscriptionVariables,
  APITypes.OnUpdateTeamGameSubscription
>;
export const onDeleteTeamGame = /* GraphQL */ `subscription OnDeleteTeamGame($filter: ModelSubscriptionTeamGameFilterInput) {
  onDeleteTeamGame(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTeamGameSubscriptionVariables,
  APITypes.OnDeleteTeamGameSubscription
>;
