import { useQuery } from "@tanstack/vue-query";
import {
  getCharacters,
  getCharactersPaginated,
  getCharacterById,
} from "../api/character";
import { queryKeys } from "./queryKeys";

export const useCharacters = () =>
  useQuery({
    queryKey: queryKeys.characters.all,
    queryFn: getCharacters,
  });

export const useCharactersPaginated = (page: number) =>
  useQuery({
    queryKey: queryKeys.characters.page(page),
    queryFn: () => getCharactersPaginated(page),
  });

export const useCharacter = (id: number | string) =>
  useQuery({
    queryKey: queryKeys.character.detail(id),
    queryFn: () => getCharacterById(id),
    // If id is not available, query will not run
    enabled: !!id,
  });
