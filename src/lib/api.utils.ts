import { useQuery } from "@tanstack/vue-query";
import {
  getCharacters,
  getCharactersPaginated,
  getCharacterById,
} from "../api/character";
import { queryKeys } from "./queryKeys";
import { computed, unref, type MaybeRef } from "vue";

export const useCharacters = () =>
  useQuery({
    queryKey: queryKeys.characters.all,
    queryFn: getCharacters,
  });

export const useCharactersPaginated = (page: MaybeRef<number>) =>
  useQuery({
    queryKey: computed(() => ["characters", unref(page)]),
    queryFn: () => getCharactersPaginated(unref(page)),
  })

export const useCharacter = (id: number | string) =>
  useQuery({
    queryKey: queryKeys.character.detail(id),
    queryFn: () => getCharacterById(id),
    // If id is not available, query will not run
    enabled: !!id,
  });
