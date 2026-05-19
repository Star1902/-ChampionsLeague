import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Pikachu",
    club: "Electric",
    nationality: "Kanto",
    position: "Attacker",
    statistics: {
      Overall: 90,
      Pace: 95,
      Shooting: 85,
      Passing: 70,
      Dribbling: 92,
      Defending: 55,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Charizard",
    club: "Fire",
    nationality: "Kanto",
    position: "All-Rounder",
    statistics: {
      Overall: 94,
      Pace: 88,
      Shooting: 93,
      Passing: 72,
      Dribbling: 80,
      Defending: 78,
      Physical: 90,
    },
  },
  {
    id: 3,
    name: "Blastoise",
    club: "Water",
    nationality: "Kanto",
    position: "Defender",
    statistics: {
      Overall: 91,
      Pace: 65,
      Shooting: 82,
      Passing: 75,
      Dribbling: 60,
      Defending: 95,
      Physical: 92,
    },
  },
  {
    id: 4,
    name: "Venusaur",
    club: "Grass",
    nationality: "Kanto",
    position: "Support",
    statistics: {
      Overall: 89,
      Pace: 68,
      Shooting: 84,
      Passing: 79,
      Dribbling: 65,
      Defending: 88,
      Physical: 90,
    },
  },
  {
    id: 5,
    name: "Mewtwo",
    club: "Psychic",
    nationality: "Unknown",
    position: "Special Attacker",
    statistics: {
      Overall: 99,
      Pace: 96,
      Shooting: 98,
      Passing: 94,
      Dribbling: 97,
      Defending: 85,
      Physical: 88,
    },
  },
];
export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: StatisticsModel
): Promise<PlayerModel> => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];
};