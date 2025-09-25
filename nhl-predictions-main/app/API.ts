/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreatePlayerInput = {
  id?: string | null,
  nhlID: number,
  firstName: string,
  lastName: string,
  teamPlayersId?: string | null,
};

export type ModelPlayerConditionInput = {
  nhlID?: ModelIntInput | null,
  firstName?: ModelStringInput | null,
  lastName?: ModelStringInput | null,
  and?: Array< ModelPlayerConditionInput | null > | null,
  or?: Array< ModelPlayerConditionInput | null > | null,
  not?: ModelPlayerConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  teamPlayersId?: ModelIDInput | null,
};

export type ModelIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null",
}


export type ModelStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export type ModelSizeInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
};

export type ModelIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export type Player = {
  __typename: "Player",
  id: string,
  nhlID: number,
  currentTeam?: Team | null,
  firstName: string,
  lastName: string,
  games?: ModelPlayerGameConnection | null,
  createdAt: string,
  updatedAt: string,
  teamPlayersId?: string | null,
};

export type Team = {
  __typename: "Team",
  id: string,
  nhlID: number,
  fullName: string,
  abbrev: string,
  games?: ModelTeamGameConnection | null,
  players?: ModelPlayerConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelTeamGameConnection = {
  __typename: "ModelTeamGameConnection",
  items:  Array<TeamGame | null >,
  nextToken?: string | null,
};

export type TeamGame = {
  __typename: "TeamGame",
  id: string,
  teamId: string,
  gameId: string,
  team: Team,
  game: Game,
  createdAt: string,
  updatedAt: string,
};

export type Game = {
  __typename: "Game",
  id: string,
  nhlID: number,
  season: Season,
  startTime: string,
  state: GameState,
  awayScore?: number | null,
  homeScore?: number | null,
  awayTeamID: string,
  homeTeamID: string,
  teams?: ModelTeamGameConnection | null,
  players?: ModelPlayerGameConnection | null,
  importState: ImportState,
  modelResults?: ModelModelResultConnection | null,
  createdAt: string,
  updatedAt: string,
  seasonGamesId?: string | null,
};

export type Season = {
  __typename: "Season",
  id: string,
  nhlID: number,
  games?: ModelGameConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelGameConnection = {
  __typename: "ModelGameConnection",
  items:  Array<Game | null >,
  nextToken?: string | null,
};

export enum GameState {
  FUT = "FUT",
  LIVE = "LIVE",
  ON = "ON",
  OFF = "OFF",
  CRIT = "CRIT",
  FINAL = "FINAL",
}


export type ModelPlayerGameConnection = {
  __typename: "ModelPlayerGameConnection",
  items:  Array<PlayerGame | null >,
  nextToken?: string | null,
};

export type PlayerGame = {
  __typename: "PlayerGame",
  id: string,
  playerID: string,
  gameID: string,
  player?: Player | null,
  game?: Game | null,
  teamSide: TeamSide,
  stats?: PlayerGameStats | null,
  createdAt: string,
  updatedAt: string,
};

export enum TeamSide {
  HOME = "HOME",
  AWAY = "AWAY",
}


export type PlayerGameStats = {
  __typename: "PlayerGameStats",
  position?: string | null,
  goals?: number | null,
  assists?: number | null,
  points?: number | null,
  plusMinus?: number | null,
  penaltyMinutes?: number | null,
  timeOnIce?: string | null,
  savePercentage?: number | null,
  goalsAgainst?: number | null,
  corsiFor?: number | null,
  corsiAgainst?: number | null,
  fenwickForPercent?: number | null,
  fenwickForPercentRelative?: number | null,
};

export enum ImportState {
  NEW = "NEW",
  STARTED = "STARTED",
  FAILED = "FAILED",
  RETRYING = "RETRYING",
  COMPLETED = "COMPLETED",
  FAULTY_PLAYER_GAMES = "FAULTY_PLAYER_GAMES",
  FAULTY_STATS_SOURCE = "FAULTY_STATS_SOURCE",
  MULTIPLE_PLAYERS_WITH_SAME_NAME = "MULTIPLE_PLAYERS_WITH_SAME_NAME",
}


export type ModelModelResultConnection = {
  __typename: "ModelModelResultConnection",
  items:  Array<ModelResult | null >,
  nextToken?: string | null,
};

export type ModelResult = {
  __typename: "ModelResult",
  id: string,
  createdAt: string,
  gameID: string,
  game?: Game | null,
  modelName: string,
  homeTeamWinChance: number,
  updatedAt: string,
};

export type ModelPlayerConnection = {
  __typename: "ModelPlayerConnection",
  items:  Array<Player | null >,
  nextToken?: string | null,
};

export type UpdatePlayerInput = {
  id: string,
  nhlID?: number | null,
  firstName?: string | null,
  lastName?: string | null,
  teamPlayersId?: string | null,
};

export type DeletePlayerInput = {
  id: string,
};

export type CreateTeamInput = {
  id?: string | null,
  nhlID: number,
  fullName: string,
  abbrev: string,
};

export type ModelTeamConditionInput = {
  nhlID?: ModelIntInput | null,
  fullName?: ModelStringInput | null,
  abbrev?: ModelStringInput | null,
  and?: Array< ModelTeamConditionInput | null > | null,
  or?: Array< ModelTeamConditionInput | null > | null,
  not?: ModelTeamConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateTeamInput = {
  id: string,
  nhlID?: number | null,
  fullName?: string | null,
  abbrev?: string | null,
};

export type DeleteTeamInput = {
  id: string,
};

export type CreateSeasonInput = {
  id?: string | null,
  nhlID: number,
};

export type ModelSeasonConditionInput = {
  nhlID?: ModelIntInput | null,
  and?: Array< ModelSeasonConditionInput | null > | null,
  or?: Array< ModelSeasonConditionInput | null > | null,
  not?: ModelSeasonConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateSeasonInput = {
  id: string,
  nhlID?: number | null,
};

export type DeleteSeasonInput = {
  id: string,
};

export type CreateGameInput = {
  id?: string | null,
  nhlID: number,
  startTime: string,
  state: GameState,
  awayScore?: number | null,
  homeScore?: number | null,
  awayTeamID: string,
  homeTeamID: string,
  importState: ImportState,
  seasonGamesId?: string | null,
};

export type ModelGameConditionInput = {
  nhlID?: ModelIntInput | null,
  startTime?: ModelStringInput | null,
  state?: ModelGameStateInput | null,
  awayScore?: ModelIntInput | null,
  homeScore?: ModelIntInput | null,
  awayTeamID?: ModelIDInput | null,
  homeTeamID?: ModelIDInput | null,
  importState?: ModelImportStateInput | null,
  and?: Array< ModelGameConditionInput | null > | null,
  or?: Array< ModelGameConditionInput | null > | null,
  not?: ModelGameConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  seasonGamesId?: ModelIDInput | null,
};

export type ModelGameStateInput = {
  eq?: GameState | null,
  ne?: GameState | null,
};

export type ModelImportStateInput = {
  eq?: ImportState | null,
  ne?: ImportState | null,
};

export type UpdateGameInput = {
  id: string,
  nhlID?: number | null,
  startTime?: string | null,
  state?: GameState | null,
  awayScore?: number | null,
  homeScore?: number | null,
  awayTeamID?: string | null,
  homeTeamID?: string | null,
  importState?: ImportState | null,
  seasonGamesId?: string | null,
};

export type DeleteGameInput = {
  id: string,
};

export type CreatePlayerGameInput = {
  id?: string | null,
  playerID: string,
  gameID: string,
  teamSide: TeamSide,
  stats?: PlayerGameStatsInput | null,
};

export type PlayerGameStatsInput = {
  position?: string | null,
  goals?: number | null,
  assists?: number | null,
  points?: number | null,
  plusMinus?: number | null,
  penaltyMinutes?: number | null,
  timeOnIce?: string | null,
  savePercentage?: number | null,
  goalsAgainst?: number | null,
  corsiFor?: number | null,
  corsiAgainst?: number | null,
  fenwickForPercent?: number | null,
  fenwickForPercentRelative?: number | null,
};

export type ModelPlayerGameConditionInput = {
  playerID?: ModelIDInput | null,
  gameID?: ModelIDInput | null,
  teamSide?: ModelTeamSideInput | null,
  and?: Array< ModelPlayerGameConditionInput | null > | null,
  or?: Array< ModelPlayerGameConditionInput | null > | null,
  not?: ModelPlayerGameConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelTeamSideInput = {
  eq?: TeamSide | null,
  ne?: TeamSide | null,
};

export type UpdatePlayerGameInput = {
  id: string,
  playerID?: string | null,
  gameID?: string | null,
  teamSide?: TeamSide | null,
  stats?: PlayerGameStatsInput | null,
};

export type DeletePlayerGameInput = {
  id: string,
};

export type CreateModelResultInput = {
  id?: string | null,
  createdAt?: string | null,
  gameID: string,
  modelName: string,
  homeTeamWinChance: number,
};

export type ModelModelResultConditionInput = {
  createdAt?: ModelStringInput | null,
  gameID?: ModelIDInput | null,
  modelName?: ModelStringInput | null,
  homeTeamWinChance?: ModelFloatInput | null,
  and?: Array< ModelModelResultConditionInput | null > | null,
  or?: Array< ModelModelResultConditionInput | null > | null,
  not?: ModelModelResultConditionInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelFloatInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type UpdateModelResultInput = {
  id: string,
  createdAt?: string | null,
  gameID?: string | null,
  modelName?: string | null,
  homeTeamWinChance?: number | null,
};

export type DeleteModelResultInput = {
  id: string,
};

export type CreateTeamGameInput = {
  id?: string | null,
  teamId: string,
  gameId: string,
};

export type ModelTeamGameConditionInput = {
  teamId?: ModelIDInput | null,
  gameId?: ModelIDInput | null,
  and?: Array< ModelTeamGameConditionInput | null > | null,
  or?: Array< ModelTeamGameConditionInput | null > | null,
  not?: ModelTeamGameConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateTeamGameInput = {
  id: string,
  teamId?: string | null,
  gameId?: string | null,
};

export type DeleteTeamGameInput = {
  id: string,
};

export type ModelPlayerFilterInput = {
  id?: ModelIDInput | null,
  nhlID?: ModelIntInput | null,
  firstName?: ModelStringInput | null,
  lastName?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelPlayerFilterInput | null > | null,
  or?: Array< ModelPlayerFilterInput | null > | null,
  not?: ModelPlayerFilterInput | null,
  teamPlayersId?: ModelIDInput | null,
};

export enum ModelSortDirection {
  ASC = "ASC",
  DESC = "DESC",
}


export type ModelTeamFilterInput = {
  id?: ModelIDInput | null,
  nhlID?: ModelIntInput | null,
  fullName?: ModelStringInput | null,
  abbrev?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelTeamFilterInput | null > | null,
  or?: Array< ModelTeamFilterInput | null > | null,
  not?: ModelTeamFilterInput | null,
};

export type ModelTeamConnection = {
  __typename: "ModelTeamConnection",
  items:  Array<Team | null >,
  nextToken?: string | null,
};

export type ModelSeasonFilterInput = {
  id?: ModelIDInput | null,
  nhlID?: ModelIntInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelSeasonFilterInput | null > | null,
  or?: Array< ModelSeasonFilterInput | null > | null,
  not?: ModelSeasonFilterInput | null,
};

export type ModelSeasonConnection = {
  __typename: "ModelSeasonConnection",
  items:  Array<Season | null >,
  nextToken?: string | null,
};

export type ModelGameFilterInput = {
  id?: ModelIDInput | null,
  nhlID?: ModelIntInput | null,
  startTime?: ModelStringInput | null,
  state?: ModelGameStateInput | null,
  awayScore?: ModelIntInput | null,
  homeScore?: ModelIntInput | null,
  awayTeamID?: ModelIDInput | null,
  homeTeamID?: ModelIDInput | null,
  importState?: ModelImportStateInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelGameFilterInput | null > | null,
  or?: Array< ModelGameFilterInput | null > | null,
  not?: ModelGameFilterInput | null,
  seasonGamesId?: ModelIDInput | null,
};

export type ModelPlayerGameFilterInput = {
  id?: ModelIDInput | null,
  playerID?: ModelIDInput | null,
  gameID?: ModelIDInput | null,
  teamSide?: ModelTeamSideInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelPlayerGameFilterInput | null > | null,
  or?: Array< ModelPlayerGameFilterInput | null > | null,
  not?: ModelPlayerGameFilterInput | null,
};

export type ModelIDKeyConditionInput = {
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
};

export type ModelModelResultFilterInput = {
  id?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  gameID?: ModelIDInput | null,
  modelName?: ModelStringInput | null,
  homeTeamWinChance?: ModelFloatInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelModelResultFilterInput | null > | null,
  or?: Array< ModelModelResultFilterInput | null > | null,
  not?: ModelModelResultFilterInput | null,
};

export type ModelStringKeyConditionInput = {
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
};

export type ModelTeamGameFilterInput = {
  id?: ModelIDInput | null,
  teamId?: ModelIDInput | null,
  gameId?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelTeamGameFilterInput | null > | null,
  or?: Array< ModelTeamGameFilterInput | null > | null,
  not?: ModelTeamGameFilterInput | null,
};

export type ModelSubscriptionPlayerFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  nhlID?: ModelSubscriptionIntInput | null,
  firstName?: ModelSubscriptionStringInput | null,
  lastName?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionPlayerFilterInput | null > | null,
  or?: Array< ModelSubscriptionPlayerFilterInput | null > | null,
};

export type ModelSubscriptionIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionTeamFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  nhlID?: ModelSubscriptionIntInput | null,
  fullName?: ModelSubscriptionStringInput | null,
  abbrev?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionTeamFilterInput | null > | null,
  or?: Array< ModelSubscriptionTeamFilterInput | null > | null,
  teamPlayersId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionSeasonFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  nhlID?: ModelSubscriptionIntInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionSeasonFilterInput | null > | null,
  or?: Array< ModelSubscriptionSeasonFilterInput | null > | null,
  seasonGamesId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionGameFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  nhlID?: ModelSubscriptionIntInput | null,
  startTime?: ModelSubscriptionStringInput | null,
  state?: ModelSubscriptionStringInput | null,
  awayScore?: ModelSubscriptionIntInput | null,
  homeScore?: ModelSubscriptionIntInput | null,
  awayTeamID?: ModelSubscriptionIDInput | null,
  homeTeamID?: ModelSubscriptionIDInput | null,
  importState?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionGameFilterInput | null > | null,
  or?: Array< ModelSubscriptionGameFilterInput | null > | null,
};

export type ModelSubscriptionPlayerGameFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  playerID?: ModelSubscriptionIDInput | null,
  gameID?: ModelSubscriptionIDInput | null,
  teamSide?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionPlayerGameFilterInput | null > | null,
  or?: Array< ModelSubscriptionPlayerGameFilterInput | null > | null,
};

export type ModelSubscriptionModelResultFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  gameID?: ModelSubscriptionIDInput | null,
  modelName?: ModelSubscriptionStringInput | null,
  homeTeamWinChance?: ModelSubscriptionFloatInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionModelResultFilterInput | null > | null,
  or?: Array< ModelSubscriptionModelResultFilterInput | null > | null,
};

export type ModelSubscriptionFloatInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionTeamGameFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  teamId?: ModelSubscriptionIDInput | null,
  gameId?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionTeamGameFilterInput | null > | null,
  or?: Array< ModelSubscriptionTeamGameFilterInput | null > | null,
};

export type CreatePlayerMutationVariables = {
  input: CreatePlayerInput,
  condition?: ModelPlayerConditionInput | null,
};

export type CreatePlayerMutation = {
  createPlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type UpdatePlayerMutationVariables = {
  input: UpdatePlayerInput,
  condition?: ModelPlayerConditionInput | null,
};

export type UpdatePlayerMutation = {
  updatePlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type DeletePlayerMutationVariables = {
  input: DeletePlayerInput,
  condition?: ModelPlayerConditionInput | null,
};

export type DeletePlayerMutation = {
  deletePlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type CreateTeamMutationVariables = {
  input: CreateTeamInput,
  condition?: ModelTeamConditionInput | null,
};

export type CreateTeamMutation = {
  createTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateTeamMutationVariables = {
  input: UpdateTeamInput,
  condition?: ModelTeamConditionInput | null,
};

export type UpdateTeamMutation = {
  updateTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteTeamMutationVariables = {
  input: DeleteTeamInput,
  condition?: ModelTeamConditionInput | null,
};

export type DeleteTeamMutation = {
  deleteTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateSeasonMutationVariables = {
  input: CreateSeasonInput,
  condition?: ModelSeasonConditionInput | null,
};

export type CreateSeasonMutation = {
  createSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateSeasonMutationVariables = {
  input: UpdateSeasonInput,
  condition?: ModelSeasonConditionInput | null,
};

export type UpdateSeasonMutation = {
  updateSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteSeasonMutationVariables = {
  input: DeleteSeasonInput,
  condition?: ModelSeasonConditionInput | null,
};

export type DeleteSeasonMutation = {
  deleteSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateGameMutationVariables = {
  input: CreateGameInput,
  condition?: ModelGameConditionInput | null,
};

export type CreateGameMutation = {
  createGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type UpdateGameMutationVariables = {
  input: UpdateGameInput,
  condition?: ModelGameConditionInput | null,
};

export type UpdateGameMutation = {
  updateGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type DeleteGameMutationVariables = {
  input: DeleteGameInput,
  condition?: ModelGameConditionInput | null,
};

export type DeleteGameMutation = {
  deleteGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type CreatePlayerGameMutationVariables = {
  input: CreatePlayerGameInput,
  condition?: ModelPlayerGameConditionInput | null,
};

export type CreatePlayerGameMutation = {
  createPlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdatePlayerGameMutationVariables = {
  input: UpdatePlayerGameInput,
  condition?: ModelPlayerGameConditionInput | null,
};

export type UpdatePlayerGameMutation = {
  updatePlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeletePlayerGameMutationVariables = {
  input: DeletePlayerGameInput,
  condition?: ModelPlayerGameConditionInput | null,
};

export type DeletePlayerGameMutation = {
  deletePlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateModelResultMutationVariables = {
  input: CreateModelResultInput,
  condition?: ModelModelResultConditionInput | null,
};

export type CreateModelResultMutation = {
  createModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type UpdateModelResultMutationVariables = {
  input: UpdateModelResultInput,
  condition?: ModelModelResultConditionInput | null,
};

export type UpdateModelResultMutation = {
  updateModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type DeleteModelResultMutationVariables = {
  input: DeleteModelResultInput,
  condition?: ModelModelResultConditionInput | null,
};

export type DeleteModelResultMutation = {
  deleteModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type CreateTeamGameMutationVariables = {
  input: CreateTeamGameInput,
  condition?: ModelTeamGameConditionInput | null,
};

export type CreateTeamGameMutation = {
  createTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateTeamGameMutationVariables = {
  input: UpdateTeamGameInput,
  condition?: ModelTeamGameConditionInput | null,
};

export type UpdateTeamGameMutation = {
  updateTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteTeamGameMutationVariables = {
  input: DeleteTeamGameInput,
  condition?: ModelTeamGameConditionInput | null,
};

export type DeleteTeamGameMutation = {
  deleteTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type GetPlayerQueryVariables = {
  id: string,
};

export type GetPlayerQuery = {
  getPlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type ListPlayersQueryVariables = {
  filter?: ModelPlayerFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListPlayersQuery = {
  listPlayers?:  {
    __typename: "ModelPlayerConnection",
    items:  Array< {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type PlayersByNhlIDQueryVariables = {
  nhlID: number,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelPlayerFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type PlayersByNhlIDQuery = {
  playersByNhlID?:  {
    __typename: "ModelPlayerConnection",
    items:  Array< {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetTeamQueryVariables = {
  id: string,
};

export type GetTeamQuery = {
  getTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListTeamsQueryVariables = {
  filter?: ModelTeamFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTeamsQuery = {
  listTeams?:  {
    __typename: "ModelTeamConnection",
    items:  Array< {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type TeamsByNhlIDQueryVariables = {
  nhlID: number,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelTeamFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type TeamsByNhlIDQuery = {
  teamsByNhlID?:  {
    __typename: "ModelTeamConnection",
    items:  Array< {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetSeasonQueryVariables = {
  id: string,
};

export type GetSeasonQuery = {
  getSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListSeasonsQueryVariables = {
  filter?: ModelSeasonFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListSeasonsQuery = {
  listSeasons?:  {
    __typename: "ModelSeasonConnection",
    items:  Array< {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type SeasonsByNhlIDQueryVariables = {
  nhlID: number,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelSeasonFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type SeasonsByNhlIDQuery = {
  seasonsByNhlID?:  {
    __typename: "ModelSeasonConnection",
    items:  Array< {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetGameQueryVariables = {
  id: string,
};

export type GetGameQuery = {
  getGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type ListGamesQueryVariables = {
  filter?: ModelGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListGamesQuery = {
  listGames?:  {
    __typename: "ModelGameConnection",
    items:  Array< {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GamesByNhlIDQueryVariables = {
  nhlID: number,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type GamesByNhlIDQuery = {
  gamesByNhlID?:  {
    __typename: "ModelGameConnection",
    items:  Array< {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetPlayerGameQueryVariables = {
  id: string,
};

export type GetPlayerGameQuery = {
  getPlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListPlayerGamesQueryVariables = {
  filter?: ModelPlayerGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListPlayerGamesQuery = {
  listPlayerGames?:  {
    __typename: "ModelPlayerGameConnection",
    items:  Array< {
      __typename: "PlayerGame",
      id: string,
      playerID: string,
      gameID: string,
      teamSide: TeamSide,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type PlayerGamesByPlayerIDAndGameIDQueryVariables = {
  playerID: string,
  gameID?: ModelIDKeyConditionInput | null,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelPlayerGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type PlayerGamesByPlayerIDAndGameIDQuery = {
  playerGamesByPlayerIDAndGameID?:  {
    __typename: "ModelPlayerGameConnection",
    items:  Array< {
      __typename: "PlayerGame",
      id: string,
      playerID: string,
      gameID: string,
      teamSide: TeamSide,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type PlayerGamesByGameIDAndPlayerIDQueryVariables = {
  gameID: string,
  playerID?: ModelIDKeyConditionInput | null,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelPlayerGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type PlayerGamesByGameIDAndPlayerIDQuery = {
  playerGamesByGameIDAndPlayerID?:  {
    __typename: "ModelPlayerGameConnection",
    items:  Array< {
      __typename: "PlayerGame",
      id: string,
      playerID: string,
      gameID: string,
      teamSide: TeamSide,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetModelResultQueryVariables = {
  id: string,
};

export type GetModelResultQuery = {
  getModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type ListModelResultsQueryVariables = {
  filter?: ModelModelResultFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListModelResultsQuery = {
  listModelResults?:  {
    __typename: "ModelModelResultConnection",
    items:  Array< {
      __typename: "ModelResult",
      id: string,
      createdAt: string,
      gameID: string,
      modelName: string,
      homeTeamWinChance: number,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ModelResultsByGameIDAndCreatedAtQueryVariables = {
  gameID: string,
  createdAt?: ModelStringKeyConditionInput | null,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelModelResultFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ModelResultsByGameIDAndCreatedAtQuery = {
  modelResultsByGameIDAndCreatedAt?:  {
    __typename: "ModelModelResultConnection",
    items:  Array< {
      __typename: "ModelResult",
      id: string,
      createdAt: string,
      gameID: string,
      modelName: string,
      homeTeamWinChance: number,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetTeamGameQueryVariables = {
  id: string,
};

export type GetTeamGameQuery = {
  getTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListTeamGamesQueryVariables = {
  filter?: ModelTeamGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTeamGamesQuery = {
  listTeamGames?:  {
    __typename: "ModelTeamGameConnection",
    items:  Array< {
      __typename: "TeamGame",
      id: string,
      teamId: string,
      gameId: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type TeamGamesByTeamIdQueryVariables = {
  teamId: string,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelTeamGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type TeamGamesByTeamIdQuery = {
  teamGamesByTeamId?:  {
    __typename: "ModelTeamGameConnection",
    items:  Array< {
      __typename: "TeamGame",
      id: string,
      teamId: string,
      gameId: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type TeamGamesByGameIdQueryVariables = {
  gameId: string,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelTeamGameFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type TeamGamesByGameIdQuery = {
  teamGamesByGameId?:  {
    __typename: "ModelTeamGameConnection",
    items:  Array< {
      __typename: "TeamGame",
      id: string,
      teamId: string,
      gameId: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type OnCreatePlayerSubscriptionVariables = {
  filter?: ModelSubscriptionPlayerFilterInput | null,
};

export type OnCreatePlayerSubscription = {
  onCreatePlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type OnUpdatePlayerSubscriptionVariables = {
  filter?: ModelSubscriptionPlayerFilterInput | null,
};

export type OnUpdatePlayerSubscription = {
  onUpdatePlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type OnDeletePlayerSubscriptionVariables = {
  filter?: ModelSubscriptionPlayerFilterInput | null,
};

export type OnDeletePlayerSubscription = {
  onDeletePlayer?:  {
    __typename: "Player",
    id: string,
    nhlID: number,
    currentTeam?:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    firstName: string,
    lastName: string,
    games?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    teamPlayersId?: string | null,
  } | null,
};

export type OnCreateTeamSubscriptionVariables = {
  filter?: ModelSubscriptionTeamFilterInput | null,
};

export type OnCreateTeamSubscription = {
  onCreateTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateTeamSubscriptionVariables = {
  filter?: ModelSubscriptionTeamFilterInput | null,
};

export type OnUpdateTeamSubscription = {
  onUpdateTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteTeamSubscriptionVariables = {
  filter?: ModelSubscriptionTeamFilterInput | null,
};

export type OnDeleteTeamSubscription = {
  onDeleteTeam?:  {
    __typename: "Team",
    id: string,
    nhlID: number,
    fullName: string,
    abbrev: string,
    games?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateSeasonSubscriptionVariables = {
  filter?: ModelSubscriptionSeasonFilterInput | null,
};

export type OnCreateSeasonSubscription = {
  onCreateSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateSeasonSubscriptionVariables = {
  filter?: ModelSubscriptionSeasonFilterInput | null,
};

export type OnUpdateSeasonSubscription = {
  onUpdateSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteSeasonSubscriptionVariables = {
  filter?: ModelSubscriptionSeasonFilterInput | null,
};

export type OnDeleteSeasonSubscription = {
  onDeleteSeason?:  {
    __typename: "Season",
    id: string,
    nhlID: number,
    games?:  {
      __typename: "ModelGameConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateGameSubscriptionVariables = {
  filter?: ModelSubscriptionGameFilterInput | null,
};

export type OnCreateGameSubscription = {
  onCreateGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type OnUpdateGameSubscriptionVariables = {
  filter?: ModelSubscriptionGameFilterInput | null,
};

export type OnUpdateGameSubscription = {
  onUpdateGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type OnDeleteGameSubscriptionVariables = {
  filter?: ModelSubscriptionGameFilterInput | null,
};

export type OnDeleteGameSubscription = {
  onDeleteGame?:  {
    __typename: "Game",
    id: string,
    nhlID: number,
    season:  {
      __typename: "Season",
      id: string,
      nhlID: number,
      createdAt: string,
      updatedAt: string,
    },
    startTime: string,
    state: GameState,
    awayScore?: number | null,
    homeScore?: number | null,
    awayTeamID: string,
    homeTeamID: string,
    teams?:  {
      __typename: "ModelTeamGameConnection",
      nextToken?: string | null,
    } | null,
    players?:  {
      __typename: "ModelPlayerGameConnection",
      nextToken?: string | null,
    } | null,
    importState: ImportState,
    modelResults?:  {
      __typename: "ModelModelResultConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    seasonGamesId?: string | null,
  } | null,
};

export type OnCreatePlayerGameSubscriptionVariables = {
  filter?: ModelSubscriptionPlayerGameFilterInput | null,
};

export type OnCreatePlayerGameSubscription = {
  onCreatePlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdatePlayerGameSubscriptionVariables = {
  filter?: ModelSubscriptionPlayerGameFilterInput | null,
};

export type OnUpdatePlayerGameSubscription = {
  onUpdatePlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeletePlayerGameSubscriptionVariables = {
  filter?: ModelSubscriptionPlayerGameFilterInput | null,
};

export type OnDeletePlayerGameSubscription = {
  onDeletePlayerGame?:  {
    __typename: "PlayerGame",
    id: string,
    playerID: string,
    gameID: string,
    player?:  {
      __typename: "Player",
      id: string,
      nhlID: number,
      firstName: string,
      lastName: string,
      createdAt: string,
      updatedAt: string,
      teamPlayersId?: string | null,
    } | null,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    teamSide: TeamSide,
    stats?:  {
      __typename: "PlayerGameStats",
      position?: string | null,
      goals?: number | null,
      assists?: number | null,
      points?: number | null,
      plusMinus?: number | null,
      penaltyMinutes?: number | null,
      timeOnIce?: string | null,
      savePercentage?: number | null,
      goalsAgainst?: number | null,
      corsiFor?: number | null,
      corsiAgainst?: number | null,
      fenwickForPercent?: number | null,
      fenwickForPercentRelative?: number | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateModelResultSubscriptionVariables = {
  filter?: ModelSubscriptionModelResultFilterInput | null,
};

export type OnCreateModelResultSubscription = {
  onCreateModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type OnUpdateModelResultSubscriptionVariables = {
  filter?: ModelSubscriptionModelResultFilterInput | null,
};

export type OnUpdateModelResultSubscription = {
  onUpdateModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type OnDeleteModelResultSubscriptionVariables = {
  filter?: ModelSubscriptionModelResultFilterInput | null,
};

export type OnDeleteModelResultSubscription = {
  onDeleteModelResult?:  {
    __typename: "ModelResult",
    id: string,
    createdAt: string,
    gameID: string,
    game?:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    } | null,
    modelName: string,
    homeTeamWinChance: number,
    updatedAt: string,
  } | null,
};

export type OnCreateTeamGameSubscriptionVariables = {
  filter?: ModelSubscriptionTeamGameFilterInput | null,
};

export type OnCreateTeamGameSubscription = {
  onCreateTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateTeamGameSubscriptionVariables = {
  filter?: ModelSubscriptionTeamGameFilterInput | null,
};

export type OnUpdateTeamGameSubscription = {
  onUpdateTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteTeamGameSubscriptionVariables = {
  filter?: ModelSubscriptionTeamGameFilterInput | null,
};

export type OnDeleteTeamGameSubscription = {
  onDeleteTeamGame?:  {
    __typename: "TeamGame",
    id: string,
    teamId: string,
    gameId: string,
    team:  {
      __typename: "Team",
      id: string,
      nhlID: number,
      fullName: string,
      abbrev: string,
      createdAt: string,
      updatedAt: string,
    },
    game:  {
      __typename: "Game",
      id: string,
      nhlID: number,
      startTime: string,
      state: GameState,
      awayScore?: number | null,
      homeScore?: number | null,
      awayTeamID: string,
      homeTeamID: string,
      importState: ImportState,
      createdAt: string,
      updatedAt: string,
      seasonGamesId?: string | null,
    },
    createdAt: string,
    updatedAt: string,
  } | null,
};
