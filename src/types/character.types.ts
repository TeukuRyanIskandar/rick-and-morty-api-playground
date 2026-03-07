interface CharacterLocation {
  name: string;
  url: string;
}

export type CharacterStatus = "alive" | "dead" | "unknown";
export type CharacterGender = "male" | "female" | "genderless" | "unknown";

export interface Character {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;

  origin: CharacterLocation;
  location: CharacterLocation;

  image: string;
  episode: string[];

  url: string;
  created: string;
}

export interface CharactersInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharactersResponse {
  info: CharactersInfo;
  results: Character[];
}

export interface GetCharactersRequest {
  name?: string;
  status?: CharacterStatus;
  species?: string;
  type?: string;
  page?: number;
}
