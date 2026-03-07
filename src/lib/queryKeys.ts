import type { GetCharactersRequest } from "../types/character.types";

/**
 * Query key factory for characters:
 * Avoids hardcoding strings throughout the app,
 * making refactoring and cache invalidation much safer.
 *
 * as const to make types readonly
 */
export const queryKeys = {
  characters: {
    all: ["characters"] as const,
    page: (page: number) => ["characters", page] as const,
    filtered: (filters: GetCharactersRequest) =>
      ["characters", "filters", filters] as const,
  },

  character: {
    all: ["character"] as const,
    detail: (id: number | string) => ["character", id] as const,
  },
};
